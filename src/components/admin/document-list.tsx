
'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Trash2, FileText, Download, Loader2, AlertCircle, ChevronDown, ChevronRight } from 'lucide-react'
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent
} from '@dnd-kit/core'
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import { SortableItem } from './sortable-item'

export default function DocumentList({
    initialDocuments,
    categories
}: {
    initialDocuments: any[],
    categories: any[]
}) {
    const [documents, setDocuments] = useState(initialDocuments)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({})
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        setDocuments(initialDocuments)
        // Default all expanded
        const initialExpanded: Record<string, boolean> = {}
        categories.forEach(cat => {
            initialExpanded[cat.id] = true
        })
        setExpandedCats(prev => ({ ...initialExpanded, ...prev }))
    }, [initialDocuments, categories])

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    const toggleCat = (id: string) => {
        setExpandedCats(prev => ({ ...prev, [id]: !prev[id] }))
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return
        try {
            const { error } = await supabase.from('documents').delete().eq('id', id)
            if (error) throw error
            router.refresh()
        } catch (error: any) {
            alert('Error: ' + error.message)
        }
    }

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event
        if (!over || active.id === over.id) return

        // We only support reordering WITHIN the same category for now to keep it simple
        // Identifying which group the item belongs to
        const activeDoc = documents.find(d => d.id === active.id)
        const overDoc = documents.find(d => d.id === over.id)

        if (activeDoc && overDoc && activeDoc.category_id === overDoc.category_id) {
            const catId = activeDoc.category_id
            const catDocs = documents.filter(d => d.category_id === catId)
            const otherDocs = documents.filter(d => d.category_id !== catId)

            const oldIndex = catDocs.findIndex(d => d.id === active.id)
            const newIndex = catDocs.findIndex(d => d.id === over.id)
            const reorderedCatDocs = arrayMove(catDocs, oldIndex, newIndex)

            const newOrder = [...reorderedCatDocs, ...otherDocs] // This is just for local state, order_index will handle global

            setDocuments(prev => {
                const updated = [...prev]
                reorderedCatDocs.forEach((doc, idx) => {
                    const i = updated.findIndex(d => d.id === doc.id)
                    updated[i] = { ...doc, order_index: idx }
                })
                return updated
            })

            setSaving(true)
            setError(null)

            try {
                const updates = reorderedCatDocs.map((doc, index) => ({
                    id: doc.id,
                    order_index: index,
                    title: doc.title,
                    file_url: doc.file_url,
                    category_id: doc.category_id,
                    file_type: doc.file_type
                }))

                const { error: upsertError } = await supabase
                    .from('documents')
                    .upsert(updates, { onConflict: 'id' })

                if (upsertError) throw upsertError
                router.refresh()
            } catch (err: any) {
                setError(err.message)
                setDocuments(initialDocuments)
            } finally {
                setSaving(false)
            }
        }
    }

    return (
        <div className="space-y-6">
            {saving && (
                <div className="flex items-center gap-2 text-orange-500 text-sm font-medium animate-pulse mb-4">
                    <Loader2 className="animate-spin h-4 w-4" />
                    Saving...
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                </div>
            )}

            {categories.map((cat) => {
                const catDocs = documents.filter(d => d.category_id === cat.id)
                const isExpanded = expandedCats[cat.id]

                return (
                    <div key={cat.id} className="border border-orange-100 rounded-2xl overflow-hidden bg-white shadow-sm">
                        <button
                            onClick={() => toggleCat(cat.id)}
                            className="w-full flex items-center justify-between p-4 bg-orange-50 hover:bg-orange-100 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                {isExpanded ? <ChevronDown size={20} className="text-orange-600" /> : <ChevronRight size={20} className="text-orange-400" />}
                                <h3 className="font-bold text-gray-800">{cat.name}</h3>
                                <span className="bg-white px-2 py-0.5 rounded-full text-xs font-bold text-orange-600 border border-orange-200">
                                    {catDocs.length}
                                </span>
                            </div>
                        </button>

                        {isExpanded && (
                            <div className="p-4 bg-white">
                                <DndContext
                                    sensors={sensors}
                                    collisionDetection={closestCenter}
                                    onDragEnd={handleDragEnd}
                                    modifiers={[restrictToVerticalAxis]}
                                >
                                    <SortableContext
                                        items={catDocs.map(d => d.id)}
                                        strategy={verticalListSortingStrategy}
                                    >
                                        <div className="space-y-2">
                                            {catDocs.map((doc) => (
                                                <SortableItem key={doc.id} id={doc.id} className="p-3 bg-gray-50 rounded-xl hover:bg-white border border-transparent hover:border-orange-200 transition-all group">
                                                    <div className="flex items-center justify-between w-full">
                                                        <div className="flex items-center gap-3">
                                                            <div className="bg-white p-2 rounded-lg group-hover:bg-orange-50 transition-colors border">
                                                                <FileText className="h-5 w-5 text-gray-400 group-hover:text-orange-600" />
                                                            </div>
                                                            <div>
                                                                <h4 className="text-sm font-bold text-gray-800">{doc.title}</h4>
                                                                <p className="text-xs text-gray-500">
                                                                    {doc.file_type?.toUpperCase()} • {new Date(doc.created_at).toLocaleDateString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <a href={doc.file_url} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-blue-500">
                                                                <Download size={16} />
                                                            </a>
                                                            <button
                                                                onClick={() => handleDelete(doc.id)}
                                                                className="p-2 text-gray-400 hover:text-red-500"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </SortableItem>
                                            ))}
                                            {catDocs.length === 0 && (
                                                <p className="text-center py-6 text-gray-400 text-sm italic">
                                                    No documents in this section.
                                                </p>
                                            )}
                                        </div>
                                    </SortableContext>
                                </DndContext>
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

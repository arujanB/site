
'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Plus, X, Loader2, AlertCircle } from 'lucide-react'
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

export default function CategoryManager({ initialCategories }: { initialCategories: any[] }) {
    const [name, setName] = useState('')
    const [categories, setCategories] = useState(initialCategories)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        setCategories(initialCategories)
    }, [initialCategories])

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!name) return

        try {
            const { error } = await supabase.from('categories').insert({
                name,
                order_index: categories.length
            })
            if (error) throw error
            setName('')
            router.refresh()
        } catch (error: any) {
            alert('Error: ' + error.message)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Delete category?')) return

        try {
            const { error } = await supabase.from('categories').delete().eq('id', id)
            if (error) throw error
            router.refresh()
        } catch (error: any) {
            alert('Error: ' + error.message)
        }
    }

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event

        if (over && active.id !== over.id) {
            const oldIndex = categories.findIndex((item) => item.id === active.id)
            const newIndex = categories.findIndex((item) => item.id === over.id)
            const newOrder = arrayMove(categories, oldIndex, newIndex)

            setCategories(newOrder)
            setSaving(true)
            setError(null)

            try {
                const updates = newOrder.map((cat, index) => ({
                    id: cat.id,
                    order_index: index,
                    name: cat.name
                }))

                const { error: upsertError } = await supabase
                    .from('categories')
                    .upsert(updates, { onConflict: 'id' })

                if (upsertError) throw upsertError
                router.refresh()
            } catch (err: any) {
                console.error('Error saving category order:', err)
                setError(err.message || 'Error saving category order.')
                setCategories(initialCategories)
            } finally {
                setSaving(false)
            }
        }
    }

    return (
        <div className="relative">
            {saving && (
                <div className="absolute -top-8 right-0 flex items-center gap-1 text-orange-500 text-xs font-medium">
                    <Loader2 className="animate-spin h-3 w-3" />
                    Saving...
                </div>
            )}

            {error && (
                <div className="mb-2 p-2 bg-red-50 border border-red-200 text-red-600 rounded text-xs flex items-center gap-2">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                </div>
            )}

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToVerticalAxis]}
            >
                <SortableContext
                    items={categories.map(c => c.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <ul className="space-y-2 mb-4">
                        {categories.map((cat) => (
                            <SortableItem key={cat.id} id={cat.id} className="bg-gray-50 px-3 py-1 rounded-md text-sm border border-transparent hover:border-orange-200 hover:bg-white transition-colors">
                                <div className="flex justify-between items-center py-1">
                                    <span>{cat.name}</span>
                                    <button onClick={() => handleDelete(cat.id)} className="text-gray-400 hover:text-red-500 p-1">
                                        <X size={14} />
                                    </button>
                                </div>
                            </SortableItem>
                        ))}
                    </ul>
                </SortableContext>
            </DndContext>

            <form onSubmit={handleAdd} className="flex gap-2">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="New Category"
                    className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
                <button
                    type="submit"
                    className="bg-orange-100 text-orange-600 p-2 rounded-md hover:bg-orange-200 transition-colors"
                >
                    <Plus size={20} />
                </button>
            </form>
        </div>
    )
}

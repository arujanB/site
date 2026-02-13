
'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Plus, X } from 'lucide-react'

export default function CategoryManager({ initialCategories }: { initialCategories: any[] }) {
    const [name, setName] = useState('')
    const router = useRouter()
    const supabase = createClient()

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!name) return

        try {
            const { error } = await supabase.from('categories').insert({ name })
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

    return (
        <div>
            <ul className="space-y-2 mb-4">
                {initialCategories.map((cat) => (
                    <li key={cat.id} className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-md text-sm">
                        <span>{cat.name}</span>
                        <button onClick={() => handleDelete(cat.id)} className="text-gray-400 hover:text-red-500">
                            <X size={14} />
                        </button>
                    </li>
                ))}
            </ul>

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
                    className="bg-orange-100 text-orange-600 p-2 rounded-md hover:bg-orange-200"
                >
                    <Plus size={20} />
                </button>
            </form>
        </div>
    )
}

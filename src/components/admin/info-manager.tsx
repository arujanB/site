
'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Save, Loader2 } from 'lucide-react'

export default function InfoManager({ initialInfo }: { initialInfo: any }) {
    const [name, setName] = useState(initialInfo?.name || '')
    const [description, setDescription] = useState(initialInfo?.description || '')
    const [saving, setSaving] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            // Upsert logic
            const { error } = await supabase.from('site_info').upsert({
                id: initialInfo?.id, // if exists
                name,
                description
            })

            if (error) throw error

            alert('Site info updated!')
            router.refresh()
        } catch (error: any) {
            alert('Error updating: ' + error.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border max-w-2xl">
            <form onSubmit={handleSave} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Kindergarten Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
                    />
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 disabled:opacity-50 flex items-center gap-2"
                >
                    {saving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4" />}
                    Save Info
                </button>
            </form>
        </div>
    )
}

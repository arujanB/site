
'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Trash2, FileText, Download } from 'lucide-react'

export default function DocumentList({ initialDocuments }: { initialDocuments: any[] }) {
    const router = useRouter()
    const supabase = createClient()

    const handleDelete = async (id: string, fileUrl: string) => {
        if (!confirm('Are you sure you want to delete this document?')) return

        try {
            // Delete from storage (optional, dependent on architecture)
            // const fileName = fileUrl.split('/').pop()
            // await supabase.storage.from('documents').remove([fileName!])

            const { error } = await supabase.from('documents').delete().eq('id', id)
            if (error) throw error

            router.refresh()
        } catch (error: any) {
            alert('Error deleting: ' + error.message)
        }
    }

    if (initialDocuments.length === 0) {
        return <p className="text-gray-500 text-center py-8">No documents found.</p>
    }

    return (
        <ul className="divide-y divide-gray-200">
            {initialDocuments.map((doc) => (
                <li key={doc.id} className="py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-gray-100 p-2 rounded-lg">
                            <FileText className="h-5 w-5 text-gray-600" />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-900">{doc.title}</h3>
                            <p className="text-xs text-gray-500">{doc.categories?.name} • {new Date(doc.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href={doc.file_url} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                            <Download size={18} />
                        </a>
                        <button
                            onClick={() => handleDelete(doc.id, doc.file_url)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    )
}

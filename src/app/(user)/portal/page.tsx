
import { createClient } from '@/utils/supabase/server'
import { FileText, Download } from 'lucide-react'

export default async function PortalPage() {
    const supabase = await createClient()

    // Fetch documents
    const { data: documents } = await supabase
        .from('documents')
        .select('*, categories(name)')
        .order('created_at', { ascending: false })

    // Group by category
    const groupedDocs: Record<string, any[]> = {}
    documents?.forEach(doc => {
        const catName = doc.categories?.name || 'Uncategorized'
        if (!groupedDocs[catName]) groupedDocs[catName] = []
        groupedDocs[catName].push(doc)
    })

    return (
        <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border-b-8 border-orange-200">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">My Documents</h1>
                <p className="text-gray-600">Access important information, schedules, and reports.</p>
            </div>

            <div className="grid gap-8">
                {Object.entries(groupedDocs).map(([category, docs]) => (
                    <div key={category} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{category}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {docs.map(doc => (
                                <div key={doc.id} className="group p-4 rounded-xl border hover:border-orange-300 hover:shadow-md transition-all bg-gray-50 hover:bg-white">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
                                                <FileText size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 line-clamp-1">{doc.title}</h3>
                                                <p className="text-xs text-gray-500">{new Date(doc.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <a
                                        href={doc.file_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg group-hover:bg-orange-500 group-hover:text-white group-hover:border-transparent transition-colors"
                                    >
                                        <Download size={16} />
                                        Download
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                {Object.keys(groupedDocs).length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No documents available at the moment.
                    </div>
                )}
            </div>
        </div>
    )
}

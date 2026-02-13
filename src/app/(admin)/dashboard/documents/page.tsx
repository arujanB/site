
import { createClient } from '@/utils/supabase/server'
import DocumentList from '@/components/admin/document-list'
import DocumentUpload from '@/components/admin/document-upload'
import CategoryManager from '@/components/admin/category-manager'

export default async function DocumentsPage() {
    const supabase = await createClient()

    // Fetch documents with their category info
    const { data: documents } = await supabase
        .from('documents')
        .select('*, categories(name)')
        .order('order_index', { ascending: true })

    // Fetch categories
    const { data: categories } = await supabase
        .from('categories')
        .select('*')
        .order('order_index', { ascending: true })

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800 font-comic">Document Management</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left Column: Grouped List (Main view) */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Content View</h2>
                            <p className="text-sm text-gray-500">Drag items to reorder</p>
                        </div>
                        <DocumentList
                            initialDocuments={documents || []}
                            categories={categories || []}
                        />
                    </div>
                </div>

                {/* Right Column: Actions */}
                <div className="space-y-6 lg:col-span-1">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                        <h2 className="text-lg font-bold mb-4 text-orange-600">Upload New</h2>
                        <DocumentUpload categories={categories || []} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                        <h2 className="text-lg font-bold mb-4 text-orange-600">Manage Sections</h2>
                        <CategoryManager initialCategories={categories || []} />
                    </div>
                </div>
            </div>
        </div>
    )
}


import { createClient } from '@/utils/supabase/server'
import DocumentList from '@/components/admin/document-list'
import DocumentUpload from '@/components/admin/document-upload'
import CategoryManager from '@/components/admin/category-manager'

export default async function DocumentsPage() {
    const supabase = await createClient()

    const { data: documents } = await supabase
        .from('documents')
        .select('*, categories(name)')
        .order('created_at', { ascending: false })

    const { data: categories } = await supabase
        .from('categories')
        .select('*')
        .order('name')

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Document Management</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <h2 className="text-lg font-bold mb-4">All Documents</h2>
                        <DocumentList initialDocuments={documents || []} />
                    </div>
                </div>

                {/* Right Column: Actions */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <h2 className="text-lg font-bold mb-4">Upload Document</h2>
                        <DocumentUpload categories={categories || []} />
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <h2 className="text-lg font-bold mb-4">Categories</h2>
                        <CategoryManager initialCategories={categories || []} />
                    </div>
                </div>
            </div>
        </div>
    )
}

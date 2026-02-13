
import { createClient } from '@/utils/supabase/server'
import { FileText, Users, Image as ImageIcon } from 'lucide-react'

export default async function AdminDashboard() {
    const supabase = await createClient()

    // Fetch stats (mock for now or real if desired)
    // const { count: docCount } = await supabase.from('documents').select('*', { count: 'exact', head: true })
    // const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true })

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Hello, Admin!</h1>
            <p className="text-gray-600">Welcome to the kindergarten management dashboard.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
                        <FileText size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Documents</p>
                        <h3 className="text-2xl font-bold">Manage files</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-4 bg-green-100 text-green-600 rounded-full">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Users</p>
                        <h3 className="text-2xl font-bold">Manage parents</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-4 bg-purple-100 text-purple-600 rounded-full">
                        <ImageIcon size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Gallery</p>
                        <h3 className="text-2xl font-bold">Manage photos</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

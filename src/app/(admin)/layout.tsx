
import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { LayoutDashboard, FileText, Image as ImageIcon, Users, Settings, LogOut } from 'lucide-react'
import { signout } from '@/app/auth/actions'

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Check role
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') {
        // If not admin, maybe redirect to user portal or show error
        // For now, redirect to portal if user, else root
        if (profile?.role === 'user') redirect('/portal')
        redirect('/')
    }

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r shadow-sm">
                <div className="p-6 border-b">
                    <h1 className="text-xl font-bold text-orange-600">Admin Panel</h1>
                    <p className="text-xs text-gray-500">Kindergarten Management</p>
                </div>
                <nav className="p-4 space-y-2">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors border-b mb-4">
                        <LayoutDashboard size={20} className="text-orange-400 rotate-180" />
                        View Main Site
                    </Link>
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors">
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>
                    <Link href="/dashboard/documents" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors">
                        <FileText size={20} />
                        Documents
                    </Link>
                    <Link href="/dashboard/photos" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors">
                        <ImageIcon size={20} />
                        Gallery
                    </Link>
                    <Link href="/dashboard/users" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors">
                        <Users size={20} />
                        Users
                    </Link>
                    <Link href="/dashboard/info" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors">
                        <Settings size={20} />
                        Site Info
                    </Link>

                    <div className="pt-8 border-t mt-8">
                        <form action={signout}>
                            <button type="submit" className="flex w-full items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                <LogOut size={20} />
                                Sign Out
                            </button>
                        </form>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8">
                {children}
            </main>
        </div>
    )
}

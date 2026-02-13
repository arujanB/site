
import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { LogOut, Home, FileText, Image as ImageIcon } from 'lucide-react'
import { signout } from '@/app/auth/actions'

export default async function UserLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-orange-50 font-sans grid grid-rows-[auto_1fr]">
            {/* Header */}
            <header className="bg-white shadow-sm border-b-4 border-orange-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="font-bold text-xl text-orange-600 hover:text-orange-700">Kindergarten Portal</Link>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600 hidden sm:inline">Welcome, Parent!</span>
                    <form action={signout}>
                        <button type="submit" className="flex items-center gap-2 text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-full transition-colors">
                            <LogOut size={16} />
                            Sign Out
                        </button>
                    </form>
                </div>
            </header>

            {/* Main Content */}
            <main className="p-6 md:p-10 max-w-7xl mx-auto w-full">
                {children}
            </main>
        </div>
    )
}

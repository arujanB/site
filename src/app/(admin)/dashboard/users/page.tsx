
import { createClient } from '@/utils/supabase/server'
import UserManager from '@/components/admin/user-manager'

export default async function UsersPage() {
    const supabase = await createClient()

    const { data: profiles } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">User Management</h1>
            <UserManager initialUsers={profiles || []} />
        </div>
    )
}

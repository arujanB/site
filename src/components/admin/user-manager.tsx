
'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Check, X } from 'lucide-react'

export default function UserManager({ initialUsers }: { initialUsers: any[] }) {
    const router = useRouter()
    const supabase = createClient()

    const handleRoleChange = async (id: string, newRole: string) => {
        try {
            const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', id)
            if (error) throw error
            router.refresh()
        } catch (error: any) {
            alert('Error updating role: ' + error.message)
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name/Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {initialUsers.map((user) => (
                        <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{user.full_name || 'No Name'}</div>
                                <div className="text-sm text-gray-500">{user.email /* Email might not be in profile, depending on schema */}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                                    {user.role}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Date(user.created_at).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                {user.role === 'user' ? (
                                    <button onClick={() => handleRoleChange(user.id, 'admin')} className="text-indigo-600 hover:text-indigo-900">Make Admin</button>
                                ) : (
                                    <button onClick={() => handleRoleChange(user.id, 'user')} className="text-orange-600 hover:text-orange-900">Make User</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

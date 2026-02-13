
import { createClient } from '@/utils/supabase/server'
import InfoManager from '@/components/admin/info-manager'

export default async function InfoPage() {
    const supabase = await createClient()
    const { data: info } = await supabase.from('site_info').select('*').single()

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Site Information</h1>
            <InfoManager initialInfo={info} />
        </div>
    )
}

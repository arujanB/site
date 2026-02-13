
import { createClient } from '@/utils/supabase/server'
import PhotoManager from '@/components/admin/photo-manager'

export default async function PhotosPage() {
    const supabase = await createClient()

    const { data: photos } = await supabase
        .from('photos')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Gallery Management</h1>
            <PhotoManager initialPhotos={photos || []} />
        </div>
    )
}

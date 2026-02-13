
'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Upload, Trash2, Loader2, Image as ImageIcon } from 'lucide-react'
import Image from 'next/image'

export default function PhotoManager({ initialPhotos }: { initialPhotos: any[] }) {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!file) return

        setUploading(true)
        try {
            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random()}.${fileExt}`
            const filePath = `${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('photos')
                .upload(filePath, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('photos')
                .getPublicUrl(filePath)

            const { error: dbError } = await supabase
                .from('photos')
                .insert({
                    url: publicUrl,
                    caption: file.name
                })

            if (dbError) throw dbError

            router.refresh()
            setFile(null)
        } catch (error: any) {
            alert('Error uploading: ' + error.message)
        } finally {
            setUploading(false)
        }
    }

    const handleDelete = async (id: string, url: string) => {
        if (!confirm('Delete photo?')) return

        try {
            const { error } = await supabase.from('photos').delete().eq('id', id)
            if (error) throw error
            router.refresh()
        } catch (error: any) {
            alert('Error: ' + error.message)
        }
    }

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h2 className="text-lg font-bold mb-4">Upload Photo</h2>
                <form onSubmit={handleUpload} className="flex gap-4 items-end">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Image File</label>
                        <input
                            type="file"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            accept="image/*"
                            className="mt-1 block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-full file:border-0
                        file:text-sm file:font-semibold
                        file:bg-orange-50 file:text-orange-700
                        hover:file:bg-orange-100"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={uploading || !file}
                        className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 disabled:opacity-50 flex items-center gap-2"
                    >
                        {uploading ? <Loader2 className="animate-spin h-4 w-4" /> : <Upload className="h-4 w-4" />}
                        Upload
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {initialPhotos.map((photo) => (
                    <div key={photo.id} className="relative group bg-gray-100 rounded-lg overflow-hidden aspect-square">
                        <img
                            src={photo.url}
                            alt={photo.caption}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                                onClick={() => handleDelete(photo.id, photo.url)}
                                className="bg-white text-red-600 p-2 rounded-full hover:bg-red-50"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}
                {initialPhotos.length === 0 && (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed">
                        <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                        No photos in gallery.
                    </div>
                )}
            </div>
        </div>
    )
}

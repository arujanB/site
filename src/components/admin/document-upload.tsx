
'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Upload, Loader2 } from 'lucide-react'

export default function DocumentUpload({ categories }: { categories: any[] }) {
    const [file, setFile] = useState<File | null>(null)
    const [title, setTitle] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [uploading, setUploading] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!file || !title || !categoryId) return

        setUploading(true)
        try {
            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random()}.${fileExt}`
            const filePath = `${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('documents')
                .upload(filePath, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('documents')
                .getPublicUrl(filePath)

            const { error: dbError } = await supabase
                .from('documents')
                .insert({
                    title,
                    file_url: publicUrl, // or filePath if using signed URLs
                    file_type: fileExt,
                    category_id: categoryId,
                })

            if (dbError) throw dbError

            router.refresh()
            setFile(null)
            setTitle('')
            setCategoryId('')
            alert('Upload successful!')
        } catch (error: any) {
            alert('Error uploading: ' + error.message)
        } finally {
            setUploading(false)
        }
    }

    return (
        <form onSubmit={handleUpload} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">File</label>
                <div className="mt-1 flex justify-center rounded-md border-2 border-dashed border-gray-300 px-6 pt-5 pb-6">
                    <div className="space-y-1 text-center">
                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                            <label className="relative cursor-pointer rounded-md bg-white font-medium text-orange-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 hover:text-orange-500">
                                <span>Upload a file</span>
                                <input
                                    type="file"
                                    className="sr-only"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                                />
                            </label>
                        </div>
                        <p className="text-xs text-gray-500">{file ? file.name : 'PDF, DOC, PPT, Images'}</p>
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={uploading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50"
            >
                {uploading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Upload'}
            </button>
        </form>
    )
}


import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { Smile, Sun, BookOpen, Clock, Shield, FileText } from 'lucide-react'

export default async function Home() {
  const supabase = await createClient()

  // Fetch site info (mock for now if DB empty types generated later)
  // const { data: info } = await supabase.from('site_info').select('*').single()

  const { data: { user } } = await supabase.auth.getUser()
  let profile = null
  if (user) {
    const { data } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    profile = data
  }

  // Fetch photos for gallery
  const { data: photos } = await supabase.from('photos').select('*').limit(4).order('created_at', { ascending: false })

  // Fetch a few documents for public view if allowed (or just titles)
  const { data: docs } = await supabase.from('documents').select('*, categories(name)').limit(3).order('created_at', { ascending: false })

  // Safe default info
  const siteInfo = {
    name: "Sunshine Kindergarten",
    description: "Where every child shines! We provide a nurturing environment for your little ones to grow, learn, and play."
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar ... (rest of header) */}
      <header className="px-6 lg:px-10 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b-4 border-orange-200">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 text-white p-2 rounded-full">
            <Sun className="h-6 w-6" />
          </div>
          <span className="font-bold text-2xl text-orange-600 tracking-tight">{siteInfo.name}</span>
        </div>
        <nav className="flex gap-4">
          {!user ? (
            <>
              <Link href="/login" className="px-4 py-2 text-sm font-bold text-orange-600 hover:bg-orange-100 rounded-full transition-colors border-2 border-transparent hover:border-orange-200">
                Parents Login
              </Link>
              <Link href="/login" className="px-4 py-2 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-full transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Admin Portal
              </Link>
            </>
          ) : (
            <Link
              href={profile?.role === 'admin' ? "/dashboard" : "/portal"}
              className="px-4 py-2 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-full transition-colors shadow-md"
            >
              Go to {profile?.role === 'admin' ? "Admin Dashboard" : "Parent Portal"}
            </Link>
          )}
        </nav>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero / Carousel Section */}
        <section className="relative w-full h-[500px] bg-sky-200 overflow-hidden flex items-center justify-center">
          {/* Use the first photo from gallery if exists, else the gradient */}
          {photos && photos.length > 0 ? (
            <img src={photos[0].url} alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-blue-300 opacity-90"></div>
          )}
          <div className="absolute inset-0 bg-black/20"></div>

          {/* Decorative circles */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full opacity-50 blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-pink-300 rounded-full opacity-50 blur-2xl"></div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <div className="inline-block p-4 mb-6 bg-white/30 backdrop-blur-sm rounded-full border-2 border-white/50 text-white">
              <Smile className="h-8 w-8 mx-auto inline mr-2" />
              <span className="font-bold text-lg">Welcome to our family</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg mb-6 tracking-tight">
              Grow. Learn. Play.
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
              {siteInfo.description}
            </p>
          </div>
        </section>

        {/* Gallery Preview / Drawings Section */}
        <section className="py-20 px-6 lg:px-10 bg-orange-50">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Our Gallery</h2>
            <p className="text-gray-600 mb-12">Take a peek into our daily life and kids' beautiful drawings.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {photos?.map(photo => (
                <div key={photo.id} className="aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-white transform hover:scale-105 transition-transform">
                  <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover" />
                </div>
              ))}
              {(!photos || photos.length === 0) && (
                <div className="col-span-full py-12 bg-white rounded-2xl border-2 border-dashed border-orange-200 text-gray-400 font-medium">
                  No photos in the gallery yet. Start by uploading some drawings!
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Info / Features Section */}
        <section className="py-20 px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-yellow-50 p-8 rounded-3xl border-b-8 border-yellow-200 hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-yellow-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-yellow-600">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Creative Learning</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our curriculum is designed to spark curiosity and creativity in every child through arts, music, and storytelling.
                </p>
              </div>

              <div className="bg-green-50 p-8 rounded-3xl border-b-8 border-green-200 hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                  <Shield className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Safe Environment</h3>
                <p className="text-gray-600 leading-relaxed">
                  Safety is our top priority. We provide a secure, clean, and monitored space for children to explore freely.
                </p>
              </div>

              <div className="bg-purple-50 p-8 rounded-3xl border-b-8 border-purple-200 hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-purple-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                  <Clock className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Flexible Care</h3>
                <p className="text-gray-600 leading-relaxed">
                  We offer flexible programs to suit the needs of working parents, including full-day and extended care options.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Documents Preview (for logged in users) */}
        {user && (
          <section className="py-20 px-6 lg:px-10 bg-sky-50">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-4xl font-extrabold text-gray-800 mb-2">Recent Documents</h2>
                  <p className="text-gray-600">Check out the latest school materials.</p>
                </div>
                <Link href="/portal" className="text-orange-600 font-bold hover:underline">View All Documents →</Link>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {docs?.map(doc => (
                  <div key={doc.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="bg-orange-100 text-orange-600 p-3 rounded-xl">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">{doc.title}</h4>
                      <p className="text-sm text-gray-500">{doc.categories?.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Call to Action */}
        <section className="py-20 px-6 text-center bg-orange-50">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 max-w-xl mx-auto">
            Ready to join our community?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!user ? (
              <>
                <Link href="/login" className="px-8 py-4 bg-orange-500 text-white font-bold rounded-xl text-lg shadow-xl hover:bg-orange-600 transition-all hover:scale-105">
                  Parent Portal
                </Link>
                <Link href="/login" className="px-8 py-4 bg-white text-orange-600 border-2 border-orange-200 font-bold rounded-xl text-lg hover:bg-orange-50 transition-all hover:scale-105">
                  Admin Login
                </Link>
              </>
            ) : (
              <Link
                href={profile?.role === 'admin' ? "/dashboard" : "/portal"}
                className="px-8 py-4 bg-orange-500 text-white font-bold rounded-xl text-lg shadow-xl hover:bg-orange-600 transition-all hover:scale-105"
              >
                Go to {profile?.role === 'admin' ? "Dashboard" : "Portal"}
              </Link>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12 px-6 text-center">
        <p className="opacity-60 text-sm">© {new Date().getFullYear()} {siteInfo.name}. All rights reserved.</p>
      </footer>
    </div>
  )
}

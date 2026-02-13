
import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { Smile, Sun, BookOpen, Clock, Shield } from 'lucide-react'

export default async function Home() {
  let supabase
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      supabase = await createClient()
    }
  } catch (e) {
    console.error("Supabase client creation failed", e)
  }

  // Fetch site info (mock for now if DB empty types generated later)
  // const { data: info } = await supabase?.from('site_info').select('*').single()

  // Safe default info
  const siteInfo = {
    name: "Sunshine Kindergarten",
    description: "Where every child shines! We provide a nurturing environment for your little ones to grow, learn, and play."
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="px-6 lg:px-10 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b-4 border-orange-200">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 text-white p-2 rounded-full">
            <Sun className="h-6 w-6" />
          </div>
          <span className="font-bold text-2xl text-orange-600 tracking-tight">{siteInfo.name}</span>
        </div>
        <nav className="flex gap-4">
          {/* The user specifically asked for buttons for admin and user login */}
          <Link href="/login" className="px-4 py-2 text-sm font-bold text-orange-600 hover:bg-orange-100 rounded-full transition-colors border-2 border-transparent hover:border-orange-200">
            Parents Login
          </Link>
          <Link href="/login" className="px-4 py-2 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-full transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Admin Portal
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero / Carousel Section */}
        <section className="relative w-full h-[500px] bg-sky-200 overflow-hidden flex items-center justify-center">
          {/* Placeholder for Carousel - The user can implement a real one with client components later */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-blue-300 opacity-90"></div>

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

        {/* Call to Action */}
        <section className="py-20 px-6 text-center bg-orange-50">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 max-w-xl mx-auto">
            Ready to join our community?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="px-8 py-4 bg-orange-500 text-white font-bold rounded-xl text-lg shadow-xl hover:bg-orange-600 transition-all hover:scale-105">
              Parent Portal
            </Link>
            <Link href="/login" className="px-8 py-4 bg-white text-orange-600 border-2 border-orange-200 font-bold rounded-xl text-lg hover:bg-orange-50 transition-all hover:scale-105">
              Admin Login
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12 px-6 text-center">
        <p className="opacity-60 text-sm">© {new Date().getFullYear()} {siteInfo.name}. All rights reserved.</p>
      </footer>
    </div>
  )
}

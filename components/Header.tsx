import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-ted-gray-200 bg-white sticky top-0 z-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-ted-red text-white font-black text-xl px-2 py-1 tracking-tight">
                TEDDIE
              </div>
              <span className="hidden md:block text-sm text-ted-gray-900 font-medium">
                Ideas change everything
              </span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/talks" className="text-sm font-bold text-ted-gray-900 hover:text-ted-red transition-colors tracking-wide">
              WATCH
            </Link>
            <Link href="/topics" className="text-sm font-bold text-ted-gray-900 hover:text-ted-red transition-colors tracking-wide">
              TOPICS
            </Link>
            <Link href="/speakers" className="text-sm font-bold text-ted-gray-900 hover:text-ted-red transition-colors tracking-wide">
              SPEAKERS
            </Link>
            <Link href="/playlists" className="text-sm font-bold text-ted-gray-900 hover:text-ted-red transition-colors tracking-wide">
              PLAYLISTS
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button className="bg-ted-red hover:bg-ted-red-dark text-white text-sm font-bold px-6 py-2.5 transition-colors tracking-wide">
              MEMBERSHIP
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
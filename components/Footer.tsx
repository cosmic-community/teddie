import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-ted-gray-900 text-white mt-20">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wide">WATCH</h3>
            <ul className="space-y-2 text-sm text-ted-gray-300">
              <li><Link href="/talks" className="hover:text-white transition-colors">All Talks</Link></li>
              <li><Link href="/playlists" className="hover:text-white transition-colors">Playlists</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wide">DISCOVER</h3>
            <ul className="space-y-2 text-sm text-ted-gray-300">
              <li><Link href="/topics" className="hover:text-white transition-colors">Topics</Link></li>
              <li><Link href="/speakers" className="hover:text-white transition-colors">Speakers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wide">ABOUT</h3>
            <ul className="space-y-2 text-sm text-ted-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wide">CONNECT</h3>
            <ul className="space-y-2 text-sm text-ted-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Social</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ted-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-ted-red text-white font-black text-lg px-2 py-1">TEDDIE</div>
            <span className="text-sm text-ted-gray-300">Ideas worth spreading</span>
          </div>
          <p className="text-sm text-ted-gray-500">© {new Date().getFullYear()} Teddie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
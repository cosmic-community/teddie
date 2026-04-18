import { getAllPlaylists } from '@/lib/cosmic'
import PlaylistCard from '@/components/PlaylistCard'

export default async function PlaylistsPage() {
  const playlists = await getAllPlaylists()

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-ted-gray-900 tracking-tight mb-3">
          Playlists
        </h1>
        <p className="text-lg text-ted-gray-500">
          Curated collections of talks from the world&apos;s leading thinkers
        </p>
      </div>
      {playlists.length === 0 ? (
        <div className="text-center py-16 text-ted-gray-500">No playlists available.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </div>
  )
}
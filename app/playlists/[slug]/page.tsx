// app/playlists/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getPlaylistBySlug } from '@/lib/cosmic'
import TalkGrid from '@/components/TalkGrid'

export default async function PlaylistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const playlist = await getPlaylistBySlug(slug)

  if (!playlist) {
    notFound()
  }

  const title = playlist.metadata?.title || playlist.title
  const description = playlist.metadata?.description
  const coverImage = playlist.metadata?.cover_image
  const talks = playlist.metadata?.talks || []
  const curator = playlist.metadata?.curator

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-ted-gray-900 text-white overflow-hidden">
        {coverImage && (
          <div className="absolute inset-0 opacity-50">
            <img
              src={`${coverImage.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover"
              width={1600}
              height={500}
            />
          </div>
        )}
        <div className="relative max-w-[1400px] mx-auto px-6 py-20 md:py-28">
          <div className="text-sm font-bold text-ted-red tracking-widest mb-4 uppercase">
            Playlist · {talks.length} Talks
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4 leading-[1.05]">
            {title}
          </h1>
          {description && (
            <p className="text-lg md:text-xl text-ted-gray-300 max-w-3xl leading-relaxed mb-4">
              {description}
            </p>
          )}
          {curator && (
            <p className="text-sm text-ted-gray-300">
              Curated by <span className="font-bold text-white">{curator}</span>
            </p>
          )}
        </div>
      </div>

      {/* Talks */}
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        {talks.length > 0 ? (
          <TalkGrid talks={talks} columns={3} />
        ) : (
          <p className="text-ted-gray-500">No talks in this playlist yet.</p>
        )}
      </div>
    </div>
  )
}
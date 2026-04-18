import Link from 'next/link'
import type { Playlist } from '@/types'

interface PlaylistCardProps {
  playlist: Playlist
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  if (!playlist) return null

  const coverImage = playlist.metadata?.cover_image
  const title = playlist.metadata?.title || playlist.title
  const description = playlist.metadata?.description
  const talks = playlist.metadata?.talks
  const talkCount = talks?.length || 0

  return (
    <Link href={`/playlists/${playlist.slug}`} className="group block">
      <div className="relative overflow-hidden bg-ted-gray-100 aspect-video mb-4">
        {coverImage && (
          <img
            src={`${coverImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={400}
            height={225}
          />
        )}
        <div className="absolute top-3 left-3 bg-white/95 text-ted-gray-900 text-xs font-bold px-3 py-1.5 tracking-wide">
          PLAYLIST · {talkCount} TALKS
        </div>
      </div>
      <h3 className="text-xl font-bold text-ted-gray-900 group-hover:text-ted-red transition-colors mb-2 line-clamp-2 leading-tight">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-ted-gray-500 line-clamp-2">{description}</p>
      )}
    </Link>
  )
}
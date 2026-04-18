import Link from 'next/link'
import type { Speaker } from '@/types'

interface SpeakerCardProps {
  speaker: Speaker
}

export default function SpeakerCard({ speaker }: SpeakerCardProps) {
  if (!speaker) return null

  const photo = speaker.metadata?.photo
  const fullName = speaker.metadata?.full_name || speaker.title
  const occupation = speaker.metadata?.occupation

  return (
    <Link href={`/speakers/${speaker.slug}`} className="group block text-center">
      <div className="relative overflow-hidden bg-ted-gray-100 aspect-square mb-4 rounded-full">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=500&h=500&fit=crop&auto=format,compress`}
            alt={fullName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={250}
            height={250}
          />
        )}
      </div>
      <h3 className="text-lg font-bold text-ted-gray-900 group-hover:text-ted-red transition-colors mb-1">
        {fullName}
      </h3>
      {occupation && (
        <p className="text-sm text-ted-gray-500 line-clamp-2">{occupation}</p>
      )}
    </Link>
  )
}
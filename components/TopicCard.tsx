import Link from 'next/link'
import type { Topic } from '@/types'

interface TopicCardProps {
  topic: Topic
}

export default function TopicCard({ topic }: TopicCardProps) {
  if (!topic) return null

  const coverImage = topic.metadata?.cover_image
  const name = topic.metadata?.name || topic.title
  const description = topic.metadata?.description

  return (
    <Link href={`/topics/${topic.slug}`} className="group block">
      <div className="relative overflow-hidden bg-ted-gray-900 aspect-[4/3] mb-3">
        {coverImage && (
          <img
            src={`${coverImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
            width={400}
            height={300}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
          <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            {name}
          </h3>
        </div>
      </div>
      {description && (
        <p className="text-sm text-ted-gray-700 line-clamp-2">{description}</p>
      )}
    </Link>
  )
}
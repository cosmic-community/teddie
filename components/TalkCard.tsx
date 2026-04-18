import Link from 'next/link'
import type { Talk } from '@/types'
import { formatDuration, formatViews, formatDate } from '@/lib/utils'

interface TalkCardProps {
  talk: Talk
}

export default function TalkCard({ talk }: TalkCardProps) {
  if (!talk) return null

  const thumbnail = talk.metadata?.thumbnail
  const duration = talk.metadata?.duration
  const speaker = talk.metadata?.speaker
  const topics = talk.metadata?.topics
  const title = talk.metadata?.title || talk.title
  const views = talk.metadata?.views
  const recordedDate = talk.metadata?.recorded_date
  const firstTopic = topics && topics.length > 0 ? topics[0] : null

  return (
    <Link href={`/talks/${talk.slug}`} className="group block">
      <div className="relative overflow-hidden bg-ted-gray-100 aspect-video mb-3">
        {thumbnail && (
          <img
            src={`${thumbnail.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={400}
            height={225}
          />
        )}
        {duration && (
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1">
            {formatDuration(duration)}
          </div>
        )}
      </div>
      {firstTopic && (
        <div className="text-xs font-bold text-ted-red tracking-wider mb-2 uppercase">
          {firstTopic.metadata?.name || firstTopic.title}
        </div>
      )}
      <h3 className="text-lg font-bold text-ted-gray-900 group-hover:text-ted-red transition-colors line-clamp-2 mb-2 leading-tight">
        {title}
      </h3>
      <div className="text-sm text-ted-gray-500">
        {speaker && (
          <span className="font-medium text-ted-gray-700">
            {speaker.metadata?.full_name || speaker.title}
          </span>
        )}
        {speaker && (views || recordedDate) && <span> · </span>}
        {views && <span>{formatViews(views)}</span>}
        {views && recordedDate && <span> · </span>}
        {recordedDate && <span>{formatDate(recordedDate)}</span>}
      </div>
    </Link>
  )
}
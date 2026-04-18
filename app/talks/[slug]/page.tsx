// app/talks/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTalkBySlug, getAllTalks } from '@/lib/cosmic'
import { formatDuration, formatViews, formatDate, getEmbedUrl } from '@/lib/utils'
import TalkGrid from '@/components/TalkGrid'

export default async function TalkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const talk = await getTalkBySlug(slug)

  if (!talk) {
    notFound()
  }

  const allTalks = await getAllTalks()
  const relatedTalks = allTalks.filter((t) => t.id !== talk.id).slice(0, 4)

  const title = talk.metadata?.title || talk.title
  const description = talk.metadata?.description
  const videoUrl = talk.metadata?.video_url
  const embedUrl = getEmbedUrl(videoUrl)
  const thumbnail = talk.metadata?.thumbnail
  const speaker = talk.metadata?.speaker
  const topics = talk.metadata?.topics
  const duration = talk.metadata?.duration
  const views = talk.metadata?.views
  const recordedDate = talk.metadata?.recorded_date
  const event = talk.metadata?.event
  const transcript = talk.metadata?.transcript

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      {/* Video Player */}
      <div className="mb-8">
        <div className="relative aspect-video bg-black overflow-hidden">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          ) : thumbnail ? (
            <img
              src={`${thumbnail.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover"
              width={1200}
              height={675}
            />
          ) : null}
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
        <div className="lg:col-span-2">
          {/* Topics */}
          {topics && topics.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {topics.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/topics/${topic.slug}`}
                  className="text-xs font-bold text-ted-red hover:text-ted-red-dark tracking-wider uppercase"
                >
                  {topic.metadata?.name || topic.title}
                </Link>
              ))}
            </div>
          )}

          <h1 className="text-3xl md:text-5xl font-black text-ted-gray-900 tracking-tight leading-[1.1] mb-6">
            {title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-ted-gray-500 mb-6 pb-6 border-b border-ted-gray-200">
            {speaker && (
              <Link
                href={`/speakers/${speaker.slug}`}
                className="font-bold text-ted-gray-900 hover:text-ted-red transition-colors"
              >
                {speaker.metadata?.full_name || speaker.title}
              </Link>
            )}
            {duration && <span>{formatDuration(duration)}</span>}
            {views && <span>{formatViews(views)}</span>}
            {recordedDate && <span>{formatDate(recordedDate)}</span>}
            {event && <span className="font-medium">{event}</span>}
          </div>

          {/* Description */}
          {description && (
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-ted-gray-700 leading-relaxed whitespace-pre-wrap">
                {description}
              </p>
            </div>
          )}

          {/* Transcript */}
          {transcript && (
            <details className="border-t border-ted-gray-200 pt-6">
              <summary className="cursor-pointer text-lg font-bold text-ted-gray-900 hover:text-ted-red transition-colors">
                Show transcript
              </summary>
              <div className="mt-4 text-ted-gray-700 leading-relaxed whitespace-pre-wrap">
                {transcript}
              </div>
            </details>
          )}
        </div>

        {/* Speaker Sidebar */}
        {speaker && (
          <aside className="lg:col-span-1">
            <div className="bg-ted-gray-50 p-6">
              <h2 className="text-xs font-bold text-ted-gray-500 tracking-widest uppercase mb-4">
                About the speaker
              </h2>
              <Link href={`/speakers/${speaker.slug}`} className="block group">
                {speaker.metadata?.photo && (
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
                    <img
                      src={`${speaker.metadata.photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                      alt={speaker.metadata?.full_name || speaker.title}
                      className="w-full h-full object-cover"
                      width={96}
                      height={96}
                    />
                  </div>
                )}
                <h3 className="text-xl font-bold text-ted-gray-900 group-hover:text-ted-red transition-colors mb-1">
                  {speaker.metadata?.full_name || speaker.title}
                </h3>
                {speaker.metadata?.occupation && (
                  <p className="text-sm text-ted-gray-500 mb-3">
                    {speaker.metadata.occupation}
                  </p>
                )}
              </Link>
              {speaker.metadata?.biography && (
                <p className="text-sm text-ted-gray-700 leading-relaxed line-clamp-4">
                  {speaker.metadata.biography}
                </p>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Related Talks */}
      {relatedTalks.length > 0 && (
        <section className="border-t border-ted-gray-200 pt-12">
          <h2 className="text-2xl md:text-3xl font-black text-ted-gray-900 tracking-tight mb-8">
            More talks to explore
          </h2>
          <TalkGrid talks={relatedTalks} columns={4} />
        </section>
      )}
    </div>
  )
}
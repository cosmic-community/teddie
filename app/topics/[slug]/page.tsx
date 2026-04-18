// app/topics/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getTopicBySlug, getTalksByTopic } from '@/lib/cosmic'
import TalkGrid from '@/components/TalkGrid'

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const topic = await getTopicBySlug(slug)

  if (!topic) {
    notFound()
  }

  const talks = await getTalksByTopic(topic.id)

  const name = topic.metadata?.name || topic.title
  const description = topic.metadata?.description
  const coverImage = topic.metadata?.cover_image

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-ted-gray-900 text-white overflow-hidden">
        {coverImage && (
          <div className="absolute inset-0 opacity-40">
            <img
              src={`${coverImage.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover"
              width={1600}
              height={500}
            />
          </div>
        )}
        <div className="relative max-w-[1400px] mx-auto px-6 py-20 md:py-28">
          <div className="text-sm font-bold text-ted-red tracking-widest mb-4 uppercase">
            Topic
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
            {name}
          </h1>
          {description && (
            <p className="text-lg md:text-xl text-ted-gray-300 max-w-3xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Talks */}
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-black text-ted-gray-900 tracking-tight mb-8">
          {talks.length} {talks.length === 1 ? 'talk' : 'talks'} on {name}
        </h2>
        {talks.length > 0 ? (
          <TalkGrid talks={talks} columns={4} />
        ) : (
          <p className="text-ted-gray-500">No talks available for this topic yet.</p>
        )}
      </div>
    </div>
  )
}
// app/speakers/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getSpeakerBySlug, getTalksBySpeaker } from '@/lib/cosmic'
import TalkGrid from '@/components/TalkGrid'

export default async function SpeakerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const speaker = await getSpeakerBySlug(slug)

  if (!speaker) {
    notFound()
  }

  const talks = await getTalksBySpeaker(speaker.id)

  const fullName = speaker.metadata?.full_name || speaker.title
  const occupation = speaker.metadata?.occupation
  const biography = speaker.metadata?.biography
  const photo = speaker.metadata?.photo
  const website = speaker.metadata?.website

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      {/* Speaker Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16 pb-12 border-b border-ted-gray-200">
        <div className="lg:col-span-1">
          {photo && (
            <div className="aspect-square overflow-hidden bg-ted-gray-100 rounded-full max-w-sm">
              <img
                src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                alt={fullName}
                className="w-full h-full object-cover"
                width={400}
                height={400}
              />
            </div>
          )}
        </div>
        <div className="lg:col-span-2">
          <h1 className="text-4xl md:text-6xl font-black text-ted-gray-900 tracking-tight leading-[1.05] mb-3">
            {fullName}
          </h1>
          {occupation && (
            <p className="text-xl text-ted-red font-bold mb-6">{occupation}</p>
          )}
          {biography && (
            <div className="text-lg text-ted-gray-700 leading-relaxed whitespace-pre-wrap mb-6">
              {biography}
            </div>
          )}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-bold text-ted-red hover:text-ted-red-dark tracking-wide transition-colors"
            >
              VISIT WEBSITE →
            </a>
          )}
        </div>
      </div>

      {/* Speaker's Talks */}
      <div>
        <h2 className="text-3xl md:text-4xl font-black text-ted-gray-900 tracking-tight mb-8">
          Talks by {fullName}
        </h2>
        {talks.length > 0 ? (
          <TalkGrid talks={talks} columns={3} />
        ) : (
          <p className="text-ted-gray-500">No talks available from this speaker yet.</p>
        )}
      </div>
    </div>
  )
}
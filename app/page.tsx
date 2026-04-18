import Link from 'next/link'
import { getFeaturedTalks, getAllTalks, getAllTopics, getAllPlaylists } from '@/lib/cosmic'
import TalkGrid from '@/components/TalkGrid'
import TopicCard from '@/components/TopicCard'
import PlaylistCard from '@/components/PlaylistCard'
import TalkCard from '@/components/TalkCard'

export default async function HomePage() {
  const [featuredTalks, allTalks, topics, playlists] = await Promise.all([
    getFeaturedTalks(),
    getAllTalks(),
    getAllTopics(),
    getAllPlaylists(),
  ])

  const heroTalk = featuredTalks[0] || allTalks[0]
  const latestTalks = allTalks.slice(0, 8)
  const featuredGrid = featuredTalks.slice(1, 5)

  return (
    <div className="max-w-[1400px] mx-auto px-6">
      {/* Hero Section */}
      {heroTalk && (
        <section className="py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="text-sm font-bold text-ted-red tracking-widest mb-4 uppercase">
                Featured Talk
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-ted-gray-900 leading-[1.05] tracking-tight mb-6">
                {heroTalk.metadata?.title || heroTalk.title}
              </h1>
              <p className="text-lg text-ted-gray-700 leading-relaxed mb-6 line-clamp-4">
                {heroTalk.metadata?.description}
              </p>
              <Link
                href={`/talks/${heroTalk.slug}`}
                className="inline-block bg-ted-red hover:bg-ted-red-dark text-white font-bold px-8 py-4 text-sm tracking-wide transition-colors"
              >
                WATCH NOW
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <Link href={`/talks/${heroTalk.slug}`} className="block group">
                <div className="relative overflow-hidden bg-ted-gray-900 aspect-video">
                  {heroTalk.metadata?.thumbnail && (
                    <img
                      src={`${heroTalk.metadata.thumbnail.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
                      alt={heroTalk.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      width={600}
                      height={338}
                    />
                  )}
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Latest Talks */}
      {latestTalks.length > 0 && (
        <section className="py-12 border-t border-ted-gray-200">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-ted-gray-900 tracking-tight">
                Latest talks
              </h2>
            </div>
            <Link
              href="/talks"
              className="text-sm font-bold text-ted-red hover:text-ted-red-dark tracking-wide transition-colors"
            >
              SEE ALL →
            </Link>
          </div>
          <TalkGrid talks={latestTalks} columns={4} />
        </section>
      )}

      {/* Topics */}
      {topics.length > 0 && (
        <section className="py-12 border-t border-ted-gray-200">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-ted-gray-900 tracking-tight">
                Explore topics
              </h2>
              <p className="text-ted-gray-500 mt-2">Discover ideas that inspire change</p>
            </div>
            <Link
              href="/topics"
              className="text-sm font-bold text-ted-red hover:text-ted-red-dark tracking-wide transition-colors"
            >
              ALL TOPICS →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.slice(0, 6).map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Talks Grid */}
      {featuredGrid.length > 0 && (
        <section className="py-12 border-t border-ted-gray-200">
          <h2 className="text-3xl md:text-4xl font-black text-ted-gray-900 tracking-tight mb-8">
            More featured talks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredGrid.map((talk) => (
              <TalkCard key={talk.id} talk={talk} />
            ))}
          </div>
        </section>
      )}

      {/* Playlists */}
      {playlists.length > 0 && (
        <section className="py-12 border-t border-ted-gray-200">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-ted-gray-900 tracking-tight">
                Curated playlists
              </h2>
              <p className="text-ted-gray-500 mt-2">Hand-picked collections worth watching</p>
            </div>
            <Link
              href="/playlists"
              className="text-sm font-bold text-ted-red hover:text-ted-red-dark tracking-wide transition-colors"
            >
              ALL PLAYLISTS →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {playlists.slice(0, 3).map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
import { getAllTopics } from '@/lib/cosmic'
import TopicCard from '@/components/TopicCard'

export default async function TopicsPage() {
  const topics = await getAllTopics()

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-ted-gray-900 tracking-tight mb-3">
          Topics
        </h1>
        <p className="text-lg text-ted-gray-500">
          Explore ideas by subject and discover what inspires you
        </p>
      </div>
      {topics.length === 0 ? (
        <div className="text-center py-16 text-ted-gray-500">No topics available.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      )}
    </div>
  )
}
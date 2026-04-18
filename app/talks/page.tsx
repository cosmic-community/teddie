import { getAllTalks } from '@/lib/cosmic'
import TalkGrid from '@/components/TalkGrid'

export default async function TalksPage() {
  const talks = await getAllTalks()

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-ted-gray-900 tracking-tight mb-3">
          All Talks
        </h1>
        <p className="text-lg text-ted-gray-500">
          {talks.length} {talks.length === 1 ? 'talk' : 'talks'} to inspire and inform
        </p>
      </div>
      <TalkGrid talks={talks} columns={4} />
    </div>
  )
}
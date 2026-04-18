import { getAllSpeakers } from '@/lib/cosmic'
import SpeakerCard from '@/components/SpeakerCard'

export default async function SpeakersPage() {
  const speakers = await getAllSpeakers()

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-ted-gray-900 tracking-tight mb-3">
          Speakers
        </h1>
        <p className="text-lg text-ted-gray-500">
          Meet the thinkers and doers sharing ideas worth spreading
        </p>
      </div>
      {speakers.length === 0 ? (
        <div className="text-center py-16 text-ted-gray-500">No speakers available.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {speakers.map((speaker) => (
            <SpeakerCard key={speaker.id} speaker={speaker} />
          ))}
        </div>
      )}
    </div>
  )
}
import type { Talk } from '@/types'
import TalkCard from './TalkCard'

interface TalkGridProps {
  talks: Talk[]
  columns?: 2 | 3 | 4
}

export default function TalkGrid({ talks, columns = 4 }: TalkGridProps) {
  if (!talks || talks.length === 0) {
    return (
      <div className="text-center py-16 text-ted-gray-500">
        No talks available.
      </div>
    )
  }

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-x-6 gap-y-10`}>
      {talks.map((talk) => (
        <TalkCard key={talk.id} talk={talk} />
      ))}
    </div>
  )
}
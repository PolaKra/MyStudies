import { Button } from '../components/ui/Button'
import { getEvent } from '../data/api'
import type { ScreenProps } from '../types'

export function DetailsScreen({ selectedId, onNavigate }: ScreenProps) {
  const event = selectedId ? getEvent(selectedId) : undefined

  return (
    <main className='mx-auto flex max-w-xl flex-col gap-6 p-8'>
      {!event && <p>Nie zanelziono wydarzenia</p>}
      {event && (
        <div className='flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-6 shadow-sm'>
          <h1>{event.title}</h1>
          <p>
            {event.date} | {event.start}-{event.end}
          </p>
          {event.location && <p>{event.location}</p>}
          <p>{event.kind}</p>
        </div>
      )}
      <Button onClick={() => onNavigate('calendar')}>Wróć</Button>
    </main>
  )
}

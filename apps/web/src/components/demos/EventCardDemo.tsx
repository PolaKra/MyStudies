import { CalendarDays, FlaskConical, Languages, ListTodo, Presentation, Users } from 'lucide-react'
import { EventCard } from '../ui/EventCard'

const lecture = <Presentation className='size-4' />

const statuses = ['upcoming', 'attended', 'missed'] as const

const colors = [
  'red',
  'yellow',
  'blue',
  'green',
  'purple',
  'teal',
  'pink',
  'lime',
  'orange',
] as const

const types = [
  { name: 'Lecture', icon: <Presentation className='size-4' /> },
  { name: 'Lab', icon: <FlaskConical className='size-4' /> },
  { name: 'Language', icon: <Languages className='size-4' /> },
  { name: 'Club', icon: <Users className='size-4' /> },
  { name: 'Event', icon: <CalendarDays className='size-4' /> },
  { name: 'Task', icon: <ListTodo className='size-4' /> },
]

export function EventCardDemo() {
  return (
    <div className='flex flex-col gap-6'>
      {/* Each status: default, selected, disabled */}
      {statuses.map((status) => (
        <div key={status} className='flex flex-wrap gap-4'>
          <EventCard
            className='h-28 w-40'
            icon={lecture}
            title='CMK'
            time='8:30–10:00'
            location='Rm A264'
            status={status}
          />
          <EventCard
            className='h-28 w-40'
            icon={lecture}
            title='CMK'
            time='8:30–10:00'
            location='Rm A264'
            status={status}
            selected
          />
          <EventCard
            className='h-28 w-40'
            icon={lecture}
            title='CMK'
            time='8:30–10:00'
            location='Rm A264'
            status={status}
            disabled
          />
        </div>
      ))}

      {/* All colours */}
      <div className='flex flex-wrap gap-4'>
        {colors.map((color) => (
          <EventCard
            key={color}
            className='h-28 w-40'
            icon={lecture}
            title={color}
            time='8:30–10:00'
            location='Rm A264'
            color={color}
          />
        ))}
      </div>

      {/* All entry types */}
      <div className='flex flex-wrap gap-4'>
        {types.map((type) => (
          <EventCard
            key={type.name}
            className='h-28 w-40'
            icon={type.icon}
            title={type.name}
            time='8:30–10:00'
            location='Rm A264'
          />
        ))}
      </div>
    </div>
  )
}

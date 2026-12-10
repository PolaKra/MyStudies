import { Check, X } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

type Status = 'upcoming' | 'attended' | 'missed'

type Color = 'red' | 'yellow' | 'blue' | 'green' | 'purple' | 'teal' | 'pink' | 'lime' | 'orange'

type EventCardProps = ComponentProps<'button'> & {
  title: string
  time: string
  location?: string
  icon?: ReactNode
  status?: Status
  color?: Color
  selected?: boolean
}

const colors: Record<Color, string> = {
  red: 'bg-event-red',
  yellow: 'bg-event-yellow',
  blue: 'bg-event-blue',
  green: 'bg-event-green',
  purple: 'bg-event-purple',
  teal: 'bg-event-teal',
  pink: 'bg-event-pink',
  lime: 'bg-event-lime',
  orange: 'bg-event-orange',
}

const statusIcons: Record<Status, ReactNode> = {
  upcoming: null,
  attended: <Check role='img' aria-label='Attended' className='size-4' />,
  missed: <X role='img' aria-label='Missed' className='size-4' />,
}

export function EventCard({
  title,
  time,
  location,
  icon,
  status = 'upcoming',
  color = 'red',
  selected = false,
  type = 'button',
  className = '',
  ...props
}: EventCardProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`group relative flex flex-col items-start gap-2 overflow-hidden rounded-xl p-2 text-left
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus
        disabled:cursor-not-allowed disabled:opacity-50
        ${colors[color]}
        ${className}`}
      {...props}
    >
      {/* Dark overlay for hover / selected */}
      <span
        aria-hidden
        className={`absolute inset-0 ${selected ? 'bg-state-pressed' : 'group-enabled:group-hover:bg-state-hover'}`}
      />

      {/* Icon + title */}
      <span className='relative flex w-full flex-col gap-1'>
        {icon && <span className='size-4'>{icon}</span>}
        <span className='truncate text-sm font-bold text-content-primary'>{title}</span>
      </span>

      {/* Accent bar + time + room */}
      <span className='relative flex w-full gap-1'>
        <span className='w-0.5 self-stretch rounded-xs bg-bg-inverse' />
        <span className='flex flex-col text-xs text-content-secondary'>
          <span className='font-bold'>{time}</span>
          {location && <span className='font-medium opacity-85'>{location}</span>}
        </span>
      </span>

      {/* ✓ or ✕ in the top-right corner */}
      {statusIcons[status] && <span className='absolute top-2 right-2'>{statusIcons[status]}</span>}
    </button>
  )
}

import { ChevronDown, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { formatWeekRange, isoWeek } from '../lib/dates'
import type { CalendarView } from '../types'
import { Button } from './ui/Button'
import { IconButton } from './ui/IconButton'
import { Segment } from './ui/Segment'

const views: { value: CalendarView; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

type CalendarToolbarProps = {
  weekStart: Date
  view: CalendarView
  onPrevWeek: () => void
  onNextWeek: () => void
  onToday: () => void
  onViewChange: (view: CalendarView) => void
  onNewEvent: () => void
}

export function CalendarToolbar({
  weekStart,
  view,
  onPrevWeek,
  onNextWeek,
  onToday,
  onViewChange,
  onNewEvent,
}: CalendarToolbarProps) {
  return (
    <div className='flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-2'>
      {/* Zakres dat */}
      <div className='flex min-w-fit flex-1 items-center gap-1.5'>
        <h1 className='whitespace-nowrap'>
          {formatWeekRange(weekStart)},{' '}
          <span className='font-medium text-content-muted'>{weekStart.getFullYear()}</span>
        </h1>
        <ChevronDown className='size-5 text-content-muted' aria-hidden />
      </div>

      {/* Dziś + nawigacja tygodni */}
      <div className='flex items-center gap-2'>
        <Button variant='ghost' size='sm' className='h-9! bg-bg-muted' onClick={onToday}>
          Today
        </Button>
        <div className='flex h-9 items-center gap-0.5 rounded-card bg-bg-muted px-1'>
          <IconButton icon={<ChevronLeft />} aria-label='Previous week' onClick={onPrevWeek} />
          <span className='px-2.5 text-label-button'>W{isoWeek(weekStart)}</span>
          <IconButton icon={<ChevronRight />} aria-label='Next week' onClick={onNextWeek} />
        </div>
      </div>

      {/* Widok + nowe wydarzenie */}
      <div className='flex min-w-fit flex-1 items-center justify-end gap-2.5'>
        <div className='flex h-9 items-center gap-0.5 rounded-card bg-bg-muted px-px'>
          {views.map((v) => (
            <Segment
              key={v.value}
              selected={v.value === view}
              onClick={() => onViewChange(v.value)}
            >
              {v.label}
            </Segment>
          ))}
        </div>
        <Button size='sm' className='h-9!' onClick={onNewEvent}>
          <Plus className='size-4.5' aria-hidden />
          New event
        </Button>
      </div>
    </div>
  )
}

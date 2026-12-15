import type { CalendarEvent, CalendarView } from '../types'
import { CalendarToolbar } from './CalendarToolbar'
import { WeekGrid } from './WeekGrid'

type WeekCalendarProps = {
  weekStart: Date
  events: CalendarEvent[]
  today: Date
  view: CalendarView
  selectedId: string | null
  onPrevWeek: () => void
  onNextWeek: () => void
  onToday: () => void
  onViewChange: (view: CalendarView) => void
  onNewEvent: () => void
  onSelectEvent: (id: string) => void
}

export function WeekCalendar({
  weekStart,
  events,
  today,
  view,
  selectedId,
  onPrevWeek,
  onNextWeek,
  onToday,
  onViewChange,
  onNewEvent,
  onSelectEvent,
}: WeekCalendarProps) {
  return (
    <section className='flex min-h-0 flex-1 flex-col'>
      <CalendarToolbar
        weekStart={weekStart}
        view={view}
        onPrevWeek={onPrevWeek}
        onNextWeek={onNextWeek}
        onToday={onToday}
        onViewChange={onViewChange}
        onNewEvent={onNewEvent}
      />
      {events.length === 0 && (
        <p className='px-5 pb-2 text-body text-content-tertiary'>Brak wydarzeń w tym tygodniu</p>
      )}
      <WeekGrid
        weekStart={weekStart}
        events={events}
        today={today}
        selectedId={selectedId}
        onSelectEvent={onSelectEvent}
      />
    </section>
  )
}

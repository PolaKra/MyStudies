import { useState } from 'react'
import { getEventsBetween } from '../../data/api'
import { addDays, toDateKey } from '../../lib/dates'
import type { CalendarView } from '../../types'
import { WeekCalendar } from '../WeekCalendar'

const demoWeek = new Date(2026, 11, 14)
const demoNow = new Date(2026, 11, 16, 13, 20)

export function WeekCalendarDemo() {
  const [weekStart, setWeekStart] = useState(demoWeek)
  const [view, setView] = useState<CalendarView>('week')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const events = getEventsBetween(toDateKey(weekStart), toDateKey(addDays(weekStart, 6)))

  return (
    <div className='flex h-200 flex-col rounded-card border border-border-default'>
      <WeekCalendar
        weekStart={weekStart}
        events={events}
        today={demoNow}
        view={view}
        selectedId={selectedId}
        onPrevWeek={() => setWeekStart((w) => addDays(w, -7))}
        onNextWeek={() => setWeekStart((w) => addDays(w, 7))}
        onToday={() => setWeekStart(demoWeek)}
        onViewChange={(v) => {
          console.log('widok', v)
          setView(v)
        }}
        onNewEvent={() => console.log('new event')}
        onSelectEvent={(id) => {
          console.log('wybrano', id)
          setSelectedId(id)
        }}
      />
    </div>
  )
}

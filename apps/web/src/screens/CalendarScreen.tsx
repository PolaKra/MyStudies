import { useState } from 'react'
import { Sidebar } from '../components/Sidebar'
import { TopBar } from '../components/TopBar'
import { WeekCalendar } from '../components/WeekCalendar'
import { getEventsBetween } from '../data/api'
import { addDays, startOfWeek, toDateKey } from '../lib/dates'
import type { CalendarView, ScreenProps } from '../types'

export function CalendarScreen({ selectedId, onNavigate }: ScreenProps) {
  const today = new Date()
  const [weekStart, setWeekStart] = useState(() => startOfWeek(today))
  const [view, setView] = useState<CalendarView>('week')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [query, setQuery] = useState('')

  // Lista po filtrowaniu to nie stan – wyliczamy ją przy każdym renderze
  const weekEvents = getEventsBetween(toDateKey(weekStart), toDateKey(addDays(weekStart, 6)))
  const events = weekEvents.filter((e) => e.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className='flex h-screen bg-bg-default'>
      {sidebarOpen && (
        <Sidebar active='calendar' onSelect={(section) => console.log('sidebar', section)} />
      )}

      <main className='flex min-w-0 flex-1 flex-col'>
        <TopBar
          section='Calendar'
          page='Winter semester 2026/27'
          searchQuery={query}
          onSearchChange={setQuery}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
        />
        <WeekCalendar
          weekStart={weekStart}
          events={events}
          today={today}
          view={view}
          selectedId={selectedId}
          onPrevWeek={() => setWeekStart((w) => addDays(w, -7))}
          onNextWeek={() => setWeekStart((w) => addDays(w, 7))}
          onToday={() => setWeekStart(startOfWeek(new Date()))}
          onViewChange={setView}
          onNewEvent={() => console.log('new event')}
          onSelectEvent={(id) => onNavigate('details', id)}
        />
      </main>
    </div>
  )
}

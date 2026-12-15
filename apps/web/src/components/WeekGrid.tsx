import { CalendarDays, FlaskConical, Languages, ListTodo, Presentation, Users } from 'lucide-react'
import { type ReactNode, useEffect, useRef } from 'react'
import { formatTime, toDateKey, toMinutes, weekDays } from '../lib/dates'
import type { CalendarEvent, EventKind } from '../types'
import { EventCard } from './ui/EventCard'

const FIRST_HOUR = 6
const LAST_HOUR = 24
const HOUR_PX = 72
const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => FIRST_HOUR + i)

const kindIcons: Record<EventKind, ReactNode> = {
  lecture: <Presentation className='size-4' />,
  lab: <FlaskConical className='size-4' />,
  language: <Languages className='size-4' />,
  club: <Users className='size-4' />,
  event: <CalendarDays className='size-4' />,
  task: <ListTodo className='size-4' />,
}

function offset(minutes: number) {
  const clamped = Math.min(Math.max(minutes, FIRST_HOUR * 60), LAST_HOUR * 60)
  return ((clamped - FIRST_HOUR * 60) / 60) * HOUR_PX
}

type WeekGridProps = {
  weekStart: Date
  events: CalendarEvent[]
  today: Date
  selectedId: string | null
  onSelectEvent: (id: string) => void
}

export function WeekGrid({ weekStart, events, today, selectedId, onSelectEvent }: WeekGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const days = weekDays(weekStart)
  const todayKey = toDateKey(today)
  const nowMinutes = today.getHours() * 60 + today.getMinutes()

  // Na starcie przewiń tak, żeby było widać 8:00
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = offset(8 * 60) - 24
    }
  }, [])

  return (
    <div ref={scrollRef} className='min-h-0 flex-1 overflow-auto'>
      {/* Nagłówek z dniami – przyklejony do góry */}
      <div className='sticky top-0 z-20 flex min-w-fit border-b border-border-default bg-bg-default'>
        <div className='w-15 shrink-0' />
        {days.map((day, i) => {
          const isToday = toDateKey(day) === todayKey
          const isWeekend = i >= 5
          return (
            <div
              key={toDateKey(day)}
              className={`flex h-13 min-w-24 flex-1 flex-col items-center justify-center ${isWeekend ? 'bg-bg-subtle' : ''}`}
            >
              <span
                className={`text-caption ${isToday ? 'text-content-primary' : 'text-content-tertiary'}`}
              >
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              {isToday ? (
                <span className='flex size-7 items-center justify-center rounded-full bg-bg-inverse text-title-date text-content-inverse'>
                  {day.getDate()}
                </span>
              ) : (
                <span className='text-title-date'>{day.getDate()}</span>
              )}
            </div>
          )
        })}
      </div>

      <div className='relative flex min-w-fit'>
        {/* Kolumna z godzinami */}
        <div className='relative w-15 shrink-0'>
          {hours.slice(1).map((h) => (
            <span
              key={h}
              className='absolute inset-x-0 -mt-2 text-center text-caption text-content-muted'
              style={{ top: offset(h * 60) }}
            >
              {h}:00
            </span>
          ))}
        </div>

        {/* Kolumny dni */}
        {days.map((day, i) => {
          const key = toDateKey(day)
          const dayEvents = events.filter((e) => e.date === key)
          const isWeekend = i >= 5
          const isToday = key === todayKey
          return (
            <div
              key={key}
              className={`relative min-w-24 flex-1 border-l border-border-subtle ${isWeekend ? 'bg-bg-subtle' : ''}`}
            >
              {hours.map((h) => (
                <div key={h} className='h-18 border-b border-border-default'>
                  <div className='h-9 border-b border-dashed border-border-subtle' />
                </div>
              ))}

              {dayEvents.map((event) => {
                const top = offset(toMinutes(event.start))
                const height = offset(toMinutes(event.end)) - top
                // EventCard ma w sobie `relative`, więc pozycjonujemy go przez otoczkę
                return (
                  <div
                    key={event.id}
                    className='absolute inset-x-1 z-10'
                    style={{ top: top + 1, height: height - 2 }}
                  >
                    <EventCard
                      className='size-full'
                      title={event.title}
                      time={`${formatTime(event.start)}–${formatTime(event.end)}`}
                      location={event.location}
                      icon={kindIcons[event.kind]}
                      color={event.color}
                      selected={event.id === selectedId}
                      onClick={() => onSelectEvent(event.id)}
                    />
                  </div>
                )
              })}

              {/* Linia „teraz” */}
              {isToday && nowMinutes >= FIRST_HOUR * 60 && (
                <div
                  className='pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-bg-inverse'
                  style={{ top: offset(nowMinutes) }}
                >
                  <span className='absolute -top-0.75 -left-1 size-2 rounded-full bg-bg-inverse' />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

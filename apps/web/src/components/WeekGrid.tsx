import { CalendarDays, FlaskConical, Languages, ListTodo, Presentation, Users } from 'lucide-react'
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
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

const LAST_FIT_LEVEL = 3

type GridEventCardProps = {
  event: CalendarEvent
  selected: boolean
  cutTop: boolean
  cutBottom: boolean
  style: CSSProperties
  onSelect: () => void
}

function GridEventCard({
  event,
  selected,
  cutTop,
  cutBottom,
  style,
  onSelect,
}: GridEventCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState({ level: 0, size: '' })

  useLayoutEffect(() => {
    const wrapper = ref.current
    if (!wrapper) return
    const observer = new ResizeObserver(([entry]) => {
      const size = `${Math.round(entry.contentRect.width)}x${Math.round(entry.contentRect.height)}`
      setFit((f) => (f.size === size ? f : { level: 0, size }))
    })
    observer.observe(wrapper)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const card = ref.current?.firstElementChild
    if (card && fit.level < LAST_FIT_LEVEL && card.scrollHeight > card.clientHeight + 1) {
      setFit((f) => ({ ...f, level: f.level + 1 }))
    }
  }, [fit])

  return (
    <div ref={ref} className='absolute inset-x-1 z-10' style={style}>
      <EventCard
        className={`size-full ${cutTop ? 'rounded-t-none!' : ''} ${cutBottom ? 'rounded-b-none!' : ''}`}
        title={event.title}
        time={
          fit.level >= 3
            ? formatTime(event.start)
            : `${formatTime(event.start)}–${formatTime(event.end)}`
        }
        location={fit.level >= 1 ? undefined : event.location}
        icon={fit.level >= 2 ? undefined : kindIcons[event.kind]}
        color={event.color}
        selected={selected}
        onClick={onSelect}
      />
    </div>
  )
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

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = offset(7 * 60 + 30)
    }
  }, [])

  return (
    <div ref={scrollRef} className='min-h-0 flex-1 overflow-auto'>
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
                const start = toMinutes(event.start)
                const end = toMinutes(event.end) > start ? toMinutes(event.end) : LAST_HOUR * 60
                const cutTop = start < FIRST_HOUR * 60
                const cutBottom = toMinutes(event.end) <= start
                const top = offset(start) + (cutTop ? 0 : 1)
                const bottom = offset(end) - (cutBottom ? 0 : 1)
                if (bottom <= top) return null
                return (
                  <GridEventCard
                    key={event.id}
                    event={event}
                    selected={event.id === selectedId}
                    cutTop={cutTop}
                    cutBottom={cutBottom}
                    style={{ top, height: bottom - top }}
                    onSelect={() => onSelectEvent(event.id)}
                  />
                )
              })}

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

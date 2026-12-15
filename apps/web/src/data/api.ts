import type { CalendarEvent } from '../types'
import { events } from './events'

export function getEvents(): CalendarEvent[] {
  return events
}

export function getEvent(id: string): CalendarEvent | undefined {
  return events.find((e) => e.id === id)
}

// Wydarzenia z dni od `from` do `to` włącznie (daty jako 'YYYY-MM-DD')
export function getEventsBetween(from: string, to: string): CalendarEvent[] {
  return events.filter((e) => e.date >= from && e.date <= to)
}

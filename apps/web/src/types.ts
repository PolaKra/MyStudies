export type Product = {
  id: number
  name: string
  price: number
  image?: string
}

// Kalendarz

export type EventColor =
  | 'red'
  | 'yellow'
  | 'blue'
  | 'green'
  | 'purple'
  | 'teal'
  | 'pink'
  | 'lime'
  | 'orange'

export type EventKind = 'lecture' | 'lab' | 'language' | 'club' | 'event' | 'task'

export type CalendarEvent = {
  id: string
  title: string
  date: string // 'YYYY-MM-DD'
  start: string // 'HH:MM'
  end: string // 'HH:MM'
  location?: string
  color: EventColor
  kind: EventKind
}

export type CalendarView = 'day' | 'week' | 'month'

export type Screen = 'login' | 'calendar' | 'details' | 'gallery' | 'add-event'

export type ScreenProps = {
  selectedId: string | null
  onNavigate: (screen: Screen, id?: string) => void
}

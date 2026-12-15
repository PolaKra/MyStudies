import { BookOpen, CalendarDays, ChartColumn, ListTodo, NotebookPen, Settings } from 'lucide-react'
import type { ReactNode } from 'react'
import { NavItem } from './ui/NavItem'

export type SidebarSection = 'calendar' | 'tasks' | 'subjects' | 'notes' | 'grades' | 'settings'

type Item = { key: SidebarSection; label: string; icon: ReactNode }

const mainItems: Item[] = [
  { key: 'calendar', label: 'Calendar', icon: <CalendarDays className='text-nav-calendar' /> },
  { key: 'tasks', label: 'Tasks', icon: <ListTodo className='text-nav-tasks' /> },
  { key: 'subjects', label: 'Subjects', icon: <BookOpen className='text-nav-subjects' /> },
  { key: 'notes', label: 'Notes', icon: <NotebookPen className='text-nav-notes' /> },
  { key: 'grades', label: 'Grades', icon: <ChartColumn className='text-nav-grades' /> },
]

const settingsItem: Item = {
  key: 'settings',
  label: 'Settings',
  icon: <Settings className='text-nav-settings' />,
}

type SidebarProps = {
  active: SidebarSection
  onSelect: (section: SidebarSection) => void
}

export function Sidebar({ active, onSelect }: SidebarProps) {
  const renderItem = (item: Item) => (
    <NavItem
      key={item.key}
      icon={item.icon}
      active={item.key === active}
      onClick={() => onSelect(item.key)}
    >
      {item.label}
    </NavItem>
  )

  return (
    <aside className='flex h-full w-59 shrink-0 flex-col gap-1 border-r border-border-default bg-bg-default px-3 pb-3'>
      <div className='flex h-16 items-start gap-2 pt-5 pl-3'>
        <span className='mt-0.5 size-4.5 rounded-full bg-bg-inverse' aria-hidden />
        <span className='text-logo text-content-primary'>MyStudies</span>
      </div>

      <nav className='flex flex-1 flex-col gap-1'>
        {mainItems.map(renderItem)}
        <div className='flex-1' />
        {renderItem(settingsItem)}
      </nav>
    </aside>
  )
}

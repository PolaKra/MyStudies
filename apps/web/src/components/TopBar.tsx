import { CalendarDays, ChevronRight, GraduationCap, PanelLeft } from 'lucide-react'
import { IconButton } from './ui/IconButton'
import { SearchField } from './ui/SearchField'

type TopBarProps = {
  section: string
  page: string
  searchQuery: string
  onSearchChange: (query: string) => void
  onToggleSidebar: () => void
}

export function TopBar({
  section,
  page,
  searchQuery,
  onSearchChange,
  onToggleSidebar,
}: TopBarProps) {
  return (
    <header className='flex w-full items-center justify-between gap-4 px-5 py-3'>
      <div className='flex min-w-0 items-center gap-2.5'>
        <IconButton
          icon={<PanelLeft />}
          aria-label='Toggle sidebar'
          className='size-7'
          onClick={onToggleSidebar}
        />

        <nav aria-label='Breadcrumb' className='flex min-w-0 items-center gap-2 text-body'>
          <span className='flex items-center gap-1.5 text-content-muted'>
            <CalendarDays className='size-4' aria-hidden />
            {section}
          </span>
          <ChevronRight className='size-4 shrink-0 text-content-muted' aria-hidden />
          <span className='flex min-w-0 items-center gap-1.5 text-label-button text-content-primary'>
            <GraduationCap className='size-4 shrink-0' aria-hidden />
            <span className='truncate'>{page}</span>
          </span>
        </nav>
      </div>

      <SearchField
        className='max-w-75 min-w-40 flex-1'
        shortcut='⌘K'
        placeholder='Search events, tasks…'
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </header>
  )
}

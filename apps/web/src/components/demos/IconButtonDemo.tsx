import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { IconButton } from '../ui/IconButton'

export function IconButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <IconButton icon={<ChevronLeft />} aria-label='Poprzedni tydzień' />
      <IconButton icon={<ChevronRight />} aria-label='Następny tydzień' />
      <IconButton icon={<X />} aria-label='Zamknij' />
      <IconButton icon={<ChevronLeft />} aria-label='Poprzedni tydzień (wyłączony)' disabled />
    </div>
  )
}

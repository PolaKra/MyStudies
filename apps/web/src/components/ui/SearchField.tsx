import { Search } from 'lucide-react'
import type { ComponentProps } from 'react'

type SearchFieldProps = ComponentProps<'input'> & {
  // Skrót klawiszowy pokazany po prawej, np. '⌘K'
  shortcut?: string
}

export function SearchField({ shortcut, className = '', ...props }: SearchFieldProps) {
  return (
    <label
      className={`flex h-9 items-center gap-2 rounded-card bg-bg-muted pr-1.5 pl-3
        focus-within:outline-2 focus-within:outline-border-focus
        ${className}`}
    >
      <Search className='size-4 shrink-0 text-content-muted' aria-hidden />
      <input
        type='search'
        className='min-w-0 flex-1 bg-transparent text-body text-content-primary outline-none placeholder:text-content-muted'
        {...props}
      />
      {shortcut && (
        <kbd className='rounded-md bg-bg-default px-1.5 py-0.5 font-sans text-caption-key text-content-muted'>
          {shortcut}
        </kbd>
      )}
    </label>
  )
}

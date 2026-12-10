import { Check } from 'lucide-react'
import type { ComponentProps } from 'react'

type PickerOptionProps = ComponentProps<'button'> & {
  // Czy opcja jest wybrana (w Figmie: Variant "selected" – pokazuje ✓)
  selected?: boolean
}

export function PickerOption({
  selected = false,
  type = 'button',
  className = '',
  children,
  ...props
}: PickerOptionProps) {
  return (
    <button
      type={type}
      role='option'
      aria-selected={selected}
      className={`flex h-7 w-full items-center justify-between gap-2 rounded-md px-2.5 text-left text-body text-content-primary transition-colors
        ${selected ? 'bg-bg-muted' : 'enabled:hover:bg-bg-subtle'}
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}`}
      {...props}
    >
      <span className='truncate'>{children}</span>
      {selected && <Check aria-hidden className='size-4 shrink-0' />}
    </button>
  )
}

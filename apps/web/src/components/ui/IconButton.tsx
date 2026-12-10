import type { ComponentProps, ReactNode } from 'react'

type IconButtonProps = ComponentProps<'button'> & {
  // Ikona (w Figmie: Instance swap "icon")
  icon: ReactNode
  // Przycisk bez tekstu musi mieć opis dla czytnika ekranu
  'aria-label': string
}

export function IconButton({ icon, type = 'button', className = '', ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-md text-content-primary transition-colors *:size-4
        enabled:hover:bg-state-hover enabled:active:bg-state-pressed
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}`}
      {...props}
    >
      {icon}
    </button>
  )
}

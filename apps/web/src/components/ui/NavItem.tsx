import type { ComponentProps, ReactNode } from 'react'

type NavItemProps = ComponentProps<'button'> & {
  icon: ReactNode
  active?: boolean
}

export function NavItem({
  icon,
  active = false,
  type = 'button',
  className = '',
  children,
  ...props
}: NavItemProps) {
  return (
    <button
      type={type}
      aria-current={active ? 'page' : undefined}
      className={`flex h-11 w-full items-center gap-3 rounded-card px-3 text-left transition-colors *:first:size-5 *:first:shrink-0
        ${active ? 'bg-bg-muted text-body-strong text-content-primary' : 'text-body text-content-tertiary hover:bg-state-hover'}
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus
        ${className}`}
      {...props}
    >
      {icon}
      <span className='truncate'>{children}</span>
    </button>
  )
}

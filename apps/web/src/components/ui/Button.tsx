import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'muted'
type Size = 'sm' | 'md' | 'lg'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
  size?: Size
  // Całkowicie zaokrąglone rogi (np. przycisk "Log in" na ekranie logowania)
  pill?: boolean
}

// Klasy wspólne dla wszystkich wariantów
const base =
  'inline-flex items-center justify-center gap-2 text-label-button transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-none'

const overlay =
  'hover:bg-linear-to-r hover:from-state-hover hover:to-state-hover ' +
  'active:bg-linear-to-r active:from-state-pressed active:to-state-pressed'

const overlayInverse =
  'hover:bg-linear-to-r hover:from-state-hover-inverse hover:to-state-hover-inverse ' +
  'active:bg-linear-to-r active:from-state-pressed-inverse active:to-state-pressed-inverse'

// Warianty z Figmy (Variant = Primary/Secondary)
const variants: Record<Variant, string> = {
  primary: `bg-bg-inverse text-content-inverse ${overlayInverse}`,
  secondary: `border border-content-primary text-content-primary ${overlay}`,
  ghost: `text-content-primary ${overlay}`,
  danger: `bg-event-red text-content-inverse ${overlayInverse}`,
  muted: `bg-bg-muted text-content-secondary ${overlay}`,
}

// Rozmiary z Figmy (Size = Small/Medium/Large)
const sizes: Record<Size, string> = {
  sm: 'h-8 px-3',
  md: 'h-10 px-4',
  lg: 'h-12 px-6',
}

export function Button({
  variant = 'primary',
  size = 'md',
  pill = false,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${pill ? 'rounded-full' : 'rounded-lg'} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}

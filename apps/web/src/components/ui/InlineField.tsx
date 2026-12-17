import { type ComponentProps, useId } from 'react'

type InlineFieldProps = ComponentProps<'input'> & {
  // Napis po lewej stronie, wewnątrz pola (np. "Email:")
  label: string
}

// Pole tekstowe z etykietą w środku, jak na ekranie logowania w Figmie
export function InlineField({ label, id, className = '', ...props }: InlineFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div
      className={`flex h-14 items-center gap-2 rounded-full bg-bg-muted px-5
        focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-border-focus
        has-disabled:cursor-not-allowed has-disabled:opacity-50
        ${className}`}
    >
      <label htmlFor={inputId} className='shrink-0 text-title-date text-content-secondary'>
        {label}
      </label>
      <input
        id={inputId}
        className='min-w-0 flex-1 bg-transparent text-body text-content-primary outline-none placeholder:text-content-muted disabled:cursor-not-allowed'
        {...props}
      />
    </div>
  )
}

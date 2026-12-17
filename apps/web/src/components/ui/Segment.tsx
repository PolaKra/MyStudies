import type { ComponentProps } from 'react'

type SegmentProps = ComponentProps<'button'> & {
  selected?: boolean
}

export function Segment({ selected, ...props }: SegmentProps) {
  return (
    <button
      type='button'
      className={`cursor-pointer rounded-xl px-3 py-1.5 text-label-button transition-colors ${
        selected
          ? 'bg-bg-default text-content-primary'
          : 'text-content-tertiary hover:bg-state-hover hover:text-content-primary'
      }`}
      {...props}
    />
  )
}

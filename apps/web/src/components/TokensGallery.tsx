const colors = [
  'content-primary',
  'content-secondary',
  'content-tertiary',
  'content-muted',
  'content-inverse',
  'bg-default',
  'bg-subtle',
  'bg-muted',
  'bg-inverse',
  'bg-weekend-tint',
  'border-default',
  'border-subtle',
  'border-focus',
  'chip-tag-bg',
  'chip-tag-text',
  'chip-type-bg',
  'chip-type-text',
  'state-hover',
  'state-pressed',
  'state-hover-inverse',
  'state-pressed-inverse',
  'event-red',
  'event-yellow',
  'event-blue',
  'event-green',
  'event-purple',
  'event-teal',
  'event-pink',
  'event-lime',
  'event-orange',
  'nav-calendar',
  'nav-subjects',
  'nav-grades',
  'nav-tasks',
  'nav-notes',
  'nav-settings',
]

// Full class names written out, so Tailwind can find them
const colorClasses: Record<string, string> = {
  'content-primary': 'bg-content-primary',
  'content-secondary': 'bg-content-secondary',
  'content-tertiary': 'bg-content-tertiary',
  'content-muted': 'bg-content-muted',
  'content-inverse': 'bg-content-inverse',
  'bg-default': 'bg-bg-default',
  'bg-subtle': 'bg-bg-subtle',
  'bg-muted': 'bg-bg-muted',
  'bg-inverse': 'bg-bg-inverse',
  'bg-weekend-tint': 'bg-bg-weekend-tint',
  'border-default': 'bg-border-default',
  'border-subtle': 'bg-border-subtle',
  'border-focus': 'bg-border-focus',
  'chip-tag-bg': 'bg-chip-tag-bg',
  'chip-tag-text': 'bg-chip-tag-text',
  'chip-type-bg': 'bg-chip-type-bg',
  'chip-type-text': 'bg-chip-type-text',
  'state-hover': 'bg-state-hover',
  'state-pressed': 'bg-state-pressed',
  'state-hover-inverse': 'bg-state-hover-inverse',
  'state-pressed-inverse': 'bg-state-pressed-inverse',
  'event-red': 'bg-event-red',
  'event-yellow': 'bg-event-yellow',
  'event-blue': 'bg-event-blue',
  'event-green': 'bg-event-green',
  'event-purple': 'bg-event-purple',
  'event-teal': 'bg-event-teal',
  'event-pink': 'bg-event-pink',
  'event-lime': 'bg-event-lime',
  'event-orange': 'bg-event-orange',
  'nav-calendar': 'bg-nav-calendar',
  'nav-subjects': 'bg-nav-subjects',
  'nav-grades': 'bg-nav-grades',
  'nav-tasks': 'bg-nav-tasks',
  'nav-notes': 'bg-nav-notes',
  'nav-settings': 'bg-nav-settings',
}

const textStyles = [
  { className: 'text-title-page', name: 'Title/Page' },
  { className: 'text-title-date', name: 'Title/Date number' },
  { className: 'text-label-button', name: 'Label/Button' },
  { className: 'text-body', name: 'Body/Default' },
  { className: 'text-body-strong', name: 'Body/Strong' },
  { className: 'text-event-time', name: 'Event/Time' },
  { className: 'text-caption', name: 'Caption/Default' },
  { className: 'text-label-chip', name: 'Label/Chip' },
  { className: 'text-caption-key', name: 'Caption/Key' },
  { className: 'text-logo', name: 'Brand/Logotype' },
]

export function TokensGallery() {
  return (
    <section className='flex w-full flex-col gap-8 p-8'>
      <h2>Colours</h2>
      <div className='flex flex-wrap gap-4'>
        {colors.map((name) => (
          <div key={name} className='flex w-24 flex-col gap-1'>
            <div
              className={`size-16 rounded-lg border border-border-default ${colorClasses[name]}`}
            />
            <span className='text-caption'>{name}</span>
          </div>
        ))}
      </div>

      <h2>Text</h2>
      <div className='flex flex-col gap-2'>
        {textStyles.map((style) => (
          <p key={style.className} className={style.className}>
            {style.name}: The quick brown fox
          </p>
        ))}
      </div>
    </section>
  )
}

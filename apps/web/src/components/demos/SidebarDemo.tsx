import { useState } from 'react'
import { Sidebar, type SidebarSection } from '../Sidebar'

export function SidebarDemo() {
  const [active, setActive] = useState<SidebarSection>('calendar')

  return (
    <div className='flex h-150'>
      <Sidebar
        active={active}
        onSelect={(section) => {
          console.log('wybrano', section)
          setActive(section)
        }}
      />
    </div>
  )
}

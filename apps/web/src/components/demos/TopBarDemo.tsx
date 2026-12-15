import { useState } from 'react'
import { TopBar } from '../TopBar'

export function TopBarDemo() {
  const [query, setQuery] = useState('')

  return (
    <div className='flex flex-col gap-4'>
      <div className='rounded-card border border-border-default'>
        <TopBar
          section='Calendar'
          page='Winter semester 2026/27'
          searchQuery={query}
          onSearchChange={(q) => {
            console.log('szukaj', q)
            setQuery(q)
          }}
          onToggleSidebar={() => console.log('toggle sidebar')}
        />
      </div>

      {/* Trudny przypadek: bardzo długa nazwa strony */}
      <div className='rounded-card border border-border-default'>
        <TopBar
          section='Calendar'
          page='Bardzo długa nazwa semestru zimowego, która się nie zmieści na węższym ekranie – Żółć, Łódź, Gdańsk'
          searchQuery='CMK'
          onSearchChange={(q) => console.log('szukaj', q)}
          onToggleSidebar={() => console.log('toggle sidebar')}
        />
      </div>
    </div>
  )
}

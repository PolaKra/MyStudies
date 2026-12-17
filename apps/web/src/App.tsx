import { useState } from 'react'
import { AddEventScreen } from './screens/AddEventScreen'
import { CalendarScreen } from './screens/CalendarScreen'
import { DetailsScreen } from './screens/DetailsScreen'
import { GalleryScreen } from './screens/GalleryScreen'
import { LoginScreen } from './screens/LoginScreen'
import type { Screen } from './types'

function App() {
  const [screen, setScreen] = useState<Screen>('login')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  function navigate(next: Screen, id?: string) {
    setScreen(next)
    if (id) {
      setSelectedId(id)
    }
    window.scrollTo(0, 0)
  }

  const screenProps = { selectedId, onNavigate: navigate }

  return (
    <>
      {screen === 'login' && <LoginScreen {...screenProps} />}
      {screen === 'calendar' && <CalendarScreen {...screenProps} />}
      {screen === 'details' && <DetailsScreen {...screenProps} />}
      {screen === 'gallery' && <GalleryScreen />}
      {screen === 'add-event' && <AddEventScreen {...screenProps} />}
    </>
  )
}

export default App

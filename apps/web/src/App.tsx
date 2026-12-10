import { useState } from 'react'
import { ComponentsGallery } from './components/ComponentsGallery'
import { TokensGallery } from './components/TokensGallery'
import { Button } from './components/ui/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6 bg-bg-default p-8 text-content-primary'>
      <div className='text-center'>
        <h1 className='text-title-page'>Get started</h1>
        <p className='mt-2 text-body text-content-tertiary'>
          Edit <code className='rounded bg-bg-muted px-1 text-caption'>src/App.tsx</code> and save
          to test Hot Reload
        </p>
      </div>

      <Button onClick={() => setCount((c) => c + 1)}>Count is {count}</Button>

      <Button
        onClick={() => {
          console.log('testing')
        }}
      >
        Zapisz
      </Button>
      <Button variant='secondary'>Anuluj</Button>
      <Button variant='ghost' size='sm'>
        Więcej
      </Button>
      <Button variant='danger' disabled>
        Usuń
      </Button>
      <Button size='lg' className='w-full'>
        Kup teraz
      </Button>
      <TokensGallery />
      <ComponentsGallery />
    </main>
  )
}

export default App

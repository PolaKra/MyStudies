import { useState } from 'react'
import { Button } from './components/ui/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-8 text-text'>
      <div className='text-center'>
        <h1 className='text-title-page'>Get started</h1>
        <p className='mt-2 text-body text-text-muted'>
          Edit <code className='rounded bg-surface px-1 text-caption'>src/App.tsx</code> and save to test Hot Reload
        </p>
      </div>
      <button
        type='button'
        className='rounded-lg bg-primary px-4 py-2 text-label-button text-on-primary shadow hover:bg-primary-hover'
        onClick={() => setCount((c) => c + 1)}
      >
        Count is {count}
      </button>

      <Button onClick={() => { console.log("testing") }}>Zapisz</Button>
      <Button variant='secondary'>Anuluj</Button>
      <Button variant='ghost' size='sm'>Więcej</Button>
      <Button variant='danger' disabled>Usuń</Button>
      <Button size='lg' className='w-full'>Kup teraz</Button>
    </main>
  )
}

export default App
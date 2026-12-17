import { CircleUserRound, LogIn } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { InlineField } from '../components/ui/InlineField'
import type { ScreenProps } from '../types'

export function LoginScreen({ onNavigate }: ScreenProps) {
  // Stan potrzebny tylko na tym ekranie – trzymamy go tutaj
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Nie ma jeszcze serwera, więc każde dane logują – przechodzimy do kalendarza
    onNavigate('calendar')
  }

  return (
    <div className='flex min-h-screen flex-col bg-bg-default'>
      <header className='flex items-center gap-2 px-15 pt-12'>
        <span className='size-4.5 rounded-full bg-bg-inverse' aria-hidden />
        <span className='text-logo text-content-primary'>MyStudies</span>
      </header>

      <main className='flex flex-1 flex-col items-center px-4 pt-20 pb-8'>
        <CircleUserRound className='size-60 text-content-muted' strokeWidth={1.25} aria-hidden />

        <form
          onSubmit={handleSubmit}
          className='mt-2 flex w-full max-w-81 flex-col items-center gap-5'
        >
          <h1 className='sr-only'>Log in</h1>
          <InlineField
            label='Email:'
            type='email'
            name='email'
            autoComplete='email'
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full'
          />
          <InlineField
            label='Password:'
            type='password'
            name='password'
            autoComplete='current-password'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full'
          />
          <Button type='submit' variant='muted' pill className='text-title-date'>
            Log in
            <LogIn className='size-5' aria-hidden />
          </Button>
        </form>
      </main>
    </div>
  )
}

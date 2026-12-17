import { Button } from '../components/ui/Button'
import type { ScreenProps } from '../types'

export function AddEventScreen({ onNavigate }: ScreenProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    console.log('Nowe wydarzenie:', data)
    onNavigate('calendar')
  }

  return (
    <main className='mx-auto flex max-w-xl flex-col gap-6 p-8'>
      <form
        onSubmit={handleSubmit}
        className='flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm'
      >
        <h1 className='text-lg font-semibold'>Add event</h1>
        <input
          name='title'
          placeholder='Title'
          required
          className='rounded-lg border border-gray-200 px-3 py-2'
        />
        <input
          name='date'
          type='date'
          required
          className='rounded-lg border border-gray-200 px-3 py-2'
        />
        <input
          name='start'
          type='time'
          required
          className='rounded-lg border border-gray-200 px-3 py-2'
        />
        <input
          name='end'
          type='time'
          required
          className='rounded-lg border border-gray-200 px-3 py-2'
        />
        <input
          name='location'
          placeholder='Location'
          className='rounded-lg border border-gray-200 px-3 py-2'
        />
        <input
          name='kind'
          placeholder='Type'
          className='rounded-lg border border-gray-200 px-3 py-2'
        />
        <Button type='submit'>Save</Button>
      </form>
      <Button onClick={() => onNavigate('calendar')}>Back</Button>
    </main>
  )
}

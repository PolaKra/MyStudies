import { Button } from '../ui/Button'

export function ButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <Button>Primary</Button>
      <Button variant='secondary'>Secondary</Button>
      <Button size='sm'>Mały</Button>
      <Button size='lg'>Duży</Button>
      <Button disabled>Wyłączony</Button>
    </div>
  )
}

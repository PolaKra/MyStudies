import { PickerOption } from '../ui/PickerOption'

export function PickerOptionDemo() {
  return (
    <div role='listbox' aria-label='Godzina' className='flex w-32 flex-col gap-1'>
      <PickerOption>8:30</PickerOption>
      <PickerOption selected>10:00</PickerOption>
      <PickerOption>1h 30m</PickerOption>
      <PickerOption disabled>12:00</PickerOption>
      <PickerOption selected disabled>
        14:00
      </PickerOption>
    </div>
  )
}

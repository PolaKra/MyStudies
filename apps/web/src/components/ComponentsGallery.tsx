import { ButtonDemo } from './demos/ButtonDemo'
import { DayCellDemo } from './demos/DayCellDemo'
import { EventCardDemo } from './demos/EventCardDemo'
import { IconButtonDemo } from './demos/IconButtonDemo'
import { NavItemDemo } from './demos/NavItemDemo'
import { PickerOptionDemo } from './demos/PickerOptionDemo'
import { SegmentDemo } from './demos/SegmentDemo'
import { SidebarDemo } from './demos/SidebarDemo'
import { TagChipDemo } from './demos/TagChipDemo'
import { TextareaFieldDemo } from './demos/TextareaFieldDemo'
import { TextFieldDemo } from './demos/TextFieldDemo'
import { TopBarDemo } from './demos/TopBarDemo'
import { WeekCalendarDemo } from './demos/WeekCalendarDemo'

export function ComponentsGallery() {
  return (
    <section className='flex w-full flex-col gap-8 p-8'>
      <h2>Button</h2>
      <ButtonDemo />

      <h2>Icon button</h2>
      <IconButtonDemo />

      <h2>Segment</h2>
      <SegmentDemo />

      <h2>Tag chip</h2>
      <TagChipDemo />

      <h2>Text field</h2>
      <TextFieldDemo />

      <h2>Textarea field</h2>
      <TextareaFieldDemo />

      <h2>Nav item</h2>
      <NavItemDemo />

      <h2>Picker option</h2>
      <PickerOptionDemo />

      <h2>Day cell</h2>
      <DayCellDemo />

      <h2>Event card</h2>
      <EventCardDemo />

      <h2>Sidebar</h2>
      <SidebarDemo />

      <h2>Top bar</h2>
      <TopBarDemo />

      <h2>Week calendar</h2>
      <WeekCalendarDemo />
    </section>
  )
}

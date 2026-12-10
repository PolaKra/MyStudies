import { useState } from 'react'
import { Segment } from '../ui/Segment'

export function SegmentDemo() {
  const [selected, setSelected] = useState('Week')

  return (
    <div className='inline-flex w-fit gap-1 rounded-xl bg-bg-muted p-1'>
      {['Day', 'Week', 'Month'].map((item) => (
        <Segment key={item} selected={selected === item} onClick={() => setSelected(item)}>
          {item}
        </Segment>
      ))}
    </div>
  )
}

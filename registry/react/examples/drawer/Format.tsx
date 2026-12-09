'use client'
import { useState } from 'react'
import { Check, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/react/components/ui/Button'
import { Drawer } from '@/react/components/ui/Drawer'
// A choice on a phone, from the bottom edge: which cuisine to show. The rows are 44px to land a thumb on.
const cuisines = ['All cuisines', 'Tacos', 'Noodles', 'Coffee', 'Bakery']

export default function Format() {
  const [open, setOpen] = useState(false)
  const [cuisine, setDiscipline] = useState('All cuisines')
  return (
    <div className="flex min-h-72 items-center justify-center">
      <Button variant="secondary" onClick={() => setOpen(true)}><SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden="true" />{cuisine}</Button>
      <Drawer open={open} onOpenChange={setOpen} title="Cuisine" description="Show one cuisine, or all of them.">
        {(close) => (
          <ul className="flex flex-col gap-1">
            {cuisines.map((f) => (
              <li key={f}>
                <button type="button" aria-pressed={cuisine === f} data-autofocus={cuisine === f || undefined} className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-ds-sm px-3 text-left type-body text-fg outline-none transition-[background-color] duration-150 ease-standard hover:bg-ds-neutral-4 focus-visible:bg-ds-neutral-4" onClick={() => { setDiscipline(f); close() }}>
                  <span className="min-w-0 flex-1">{f}</span>
                  {cuisine === f && <Check size={16} strokeWidth={1.5} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Drawer>
    </div>
  )
}

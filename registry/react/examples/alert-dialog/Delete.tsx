'use client'
import { useState } from 'react'
import { Button } from '@/react/components/ui/Button'
import { AlertDialog } from '@/react/components/ui/AlertDialog'
// Archiving a restaurant asks first: focus starts on Cancel, and only a choice closes it. The line under says what happened.

export default function Delete() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('Acme Tacos: 48 visits.')
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-3">
      <Button variant="secondary" onClick={() => setOpen(true)}>Archive restaurant</Button>
      <p className="type-caption text-fg-muted" aria-live="polite">{note}</p>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title="Archive this restaurant?"
        description="Acme Tacos and its 48 visits leave everyone's list. This can't be undone."
        action="Archive restaurant"
        onConfirm={() => setNote('Restaurant archived.')}
        onCancel={() => setNote('Kept the restaurant.')}
      />
    </div>
  )
}

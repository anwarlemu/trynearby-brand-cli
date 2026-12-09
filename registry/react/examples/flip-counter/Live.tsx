'use client'
import { useState } from 'react'
import { FlipCounter } from '@/react/components/visuals/FlipCounter'
import { Button } from '@/react/components/ui/Button'
// The hero's live counter. Press the button: the digits that change flip over.

export default function Live() {
  const [n, setN] = useState(4589)
  return (
    <div className="flex flex-col items-center gap-6">
      <FlipCounter value={n} />
      <Button variant="secondary" size="sm" onClick={() => setN(n + 1)}>Add a visit</Button>
    </div>
  )
}

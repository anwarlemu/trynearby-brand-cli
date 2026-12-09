import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/react/components/ui/Button'
// Disabled fades to 60% and drops its shadow; a link looks like the button it stands for.

export default function States() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Start growing today</Button>
      <Button variant="secondary" disabled>How it works</Button>
      <Button href="#work" variant="secondary">Read an owner's story <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></Button>
    </div>
  )
}

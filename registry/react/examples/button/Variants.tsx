import { Button } from '@/react/components/ui/Button'
// The three variants: the plate for the one main action, secondary for the rest, ghost for tools.

export default function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Start growing today</Button>
      <Button variant="secondary">How it works</Button>
      <Button variant="ghost">Text us</Button>
    </div>
  )
}

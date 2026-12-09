import { Input } from '@/react/components/ui/Input'
// sm, md and lg, matching the buttons beside them.

export default function Sizes() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <Input size="sm" aria-label="Restaurant name, small" placeholder="Acme Tacos" />
      <Input size="md" aria-label="Restaurant name" placeholder="Acme Tacos" />
      <Input size="lg" aria-label="Restaurant name, large" placeholder="Acme Tacos" />
    </div>
  )
}

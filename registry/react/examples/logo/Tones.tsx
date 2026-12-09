import { Logo } from '@/react/components/visuals/Logo'
// The brand's colors on cream and on ink, cream out of orange, and ink for print.

export default function Tones() {
  return (
    <div className="grid grid-cols-2 gap-6 max-sm:grid-cols-1">
      <div className="flex h-40 w-64 items-center justify-center rounded-container border-2 border-edge-strong bg-surface-raised">
        <Logo variant="horizontal" height={32} />
      </div>
      <div className="flex h-40 w-64 items-center justify-center rounded-container border-2 border-edge-strong bg-surface-inverse">
        <Logo variant="horizontal" height={32} />
      </div>
      <div className="flex h-40 w-64 items-center justify-center rounded-container border-2 border-edge-strong bg-surface-accent">
        <Logo variant="horizontal" height={32} tone="cream" />
      </div>
      <div className="flex h-40 w-64 items-center justify-center rounded-container border-2 border-edge-strong bg-surface-raised">
        <Logo variant="horizontal" height={32} tone="ink" />
      </div>
    </div>
  )
}

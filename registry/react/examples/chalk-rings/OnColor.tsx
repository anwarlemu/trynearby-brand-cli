import { ChalkRings } from '@/react/components/visuals/ChalkRings'
// Cream rings on orange, for a colored block. Click the block's bare space: chalk ripples run out from the pointer.

export default function OnColor() {
  return (
    <div className="relative flex h-80 w-full max-w-2xl items-center justify-center overflow-hidden rounded-container border-2 border-edge-strong bg-surface-accent shadow-ds-panel">
      <ChalkRings onColor ripples className="absolute w-[720px]" />
      <p className="relative type-heading-3 text-fg">Word of mouth, drawn in chalk.</p>
    </div>
  )
}

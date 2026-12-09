import { SectionHead } from '@/react/components/site/SectionHead'
// A centered head and a left head with a kicker.

export default function Head() {
  return (
    <div className="flex w-full max-w-5xl flex-col gap-24">
      <SectionHead title="How TryNearby works" intro="For local food spots, and the locals who love them." />
      <SectionHead align="left" kicker="For restaurant owners" title="We bring your neighbors in." />
    </div>
  )
}

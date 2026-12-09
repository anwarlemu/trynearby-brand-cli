import { ChalkRings } from '@/react/components/visuals/ChalkRings'
// The hero's mark: the blinking pin at the center of five chalk rings, turning slowly.

export default function Pin() {
  return <ChalkRings rings={5} start={130} gap={70} pin={96} className="w-full max-w-xl" />
}

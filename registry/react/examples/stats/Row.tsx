import { Stats } from '@/react/components/site/Stats'
// The hero's three figures, the middle one live.

export default function Row() {
  return <Stats className="max-w-5xl" stats={[{ value: '200+', label: 'restaurants on TryNearby' }, { live: 4589, label: 'creator visits through TryNearby' }, { value: '600+', label: 'zip codes with local creators' }]} />
}

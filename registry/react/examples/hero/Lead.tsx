import { Hero } from '@/react/components/site/Hero'
import { Stats } from '@/react/components/site/Stats'
// The home page's lead as the site sets it, with its figures under the pin.

export default function Lead() {
  return (
    <Hero
      badge="Backed by Acme Ventures"
      title="Word of mouth"
      accent="for local businesses."
      lead="We help local restaurants get discovered by the people who live around them."
      actions={[{ label: 'Start growing today', href: '#', arrow: true }, { label: 'Are you a creator?', href: '#' }]}
    >
      <Stats stats={[{ value: '200+', label: 'restaurants on TryNearby' }, { live: 4589, label: 'creator visits through TryNearby' }, { value: '600+', label: 'zip codes with local creators' }]} />
    </Hero>
  )
}

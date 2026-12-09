'use client'
import { Collapsible } from '@/react/components/ui/Collapsible'
// A list that shows its first restaurants and opens to the rest, open with the page.
const restaurants = ['Acme Noodles', 'Acme Bakery', 'Acme Cafe']

export default function Restaurants() {
  return (
    <div className="w-100 max-w-full">
      <p className="py-2 type-ui text-fg">Acme Tacos</p>
      <Collapsible defaultOpen trigger={(open) => <span className="text-fg-muted">{open ? 'Show fewer restaurants' : 'Show 3 more restaurants'}</span>}>
        <ul className="flex flex-col">
          {restaurants.map((b) => <li key={b} className="py-2 type-ui text-fg">{b}</li>)}
        </ul>
      </Collapsible>
    </div>
  )
}

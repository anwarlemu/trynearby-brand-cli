import { Item } from '@/react/components/ui/Item'
import { ItemGroup } from '@/react/components/ui/ItemGroup'
// Restaurants in a card, each row a link with a chevron, a hairline between them.

const PROJECTS = [
  { name: 'Acme Tacos', count: '48 visits' },
  { name: 'Acme Noodles', count: '112 visits' },
  { name: 'Acme Cafe', count: '36 visits' },
]

export default function Restaurants() {
  return (
    <div className="w-full max-w-md rounded-container bg-surface-raised p-2">
      <ItemGroup>
        {PROJECTS.map((b) => (
          <li key={b.name}><Item href="#restaurants" arrow size="sm" title={b.name} description={b.count} /></li>
        ))}
      </ItemGroup>
    </div>
  )
}

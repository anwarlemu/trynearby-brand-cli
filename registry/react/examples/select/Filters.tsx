import { Select } from '@/react/components/ui/Select'
// Two filters for a search: a cuisine to pick (a placeholder until then) and the order, already chosen.
const cuisines = [
  { value: 'product', label: 'Tacos' },
  { value: 'brand', label: 'Noodles' },
  { value: 'build', label: 'Bakery' },
  { value: 'hardware', label: 'Sushi', disabled: true },
]
const orders = [
  { value: 'newest', label: 'Newest first' },
  { value: 'longest', label: 'Longest running' },
  { value: 'comments', label: 'Most comments' },
]

export default function Filters() {
  return (
    <div className="flex min-h-72 w-72 max-w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="select-discipline" className="type-label text-fg-soft">Cuisine</label>
        <Select id="select-discipline" label="Cuisine" name="cuisine" options={cuisines} placeholder="Any cuisine" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="select-order" className="type-label text-fg-soft">Sort by</label>
        <Select id="select-order" label="Sort by" name="order" options={orders} defaultValue="longest" />
        <p className="type-caption text-fg-muted">The longest restaurants first.</p>
      </div>
    </div>
  )
}

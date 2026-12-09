import { ToggleGroup } from '@/react/components/ui/ToggleGroup'
// Which cuisines to show: several can stay on. And a size for the grid: one at most.

export default function Cuisines() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="flex flex-col items-start gap-2">
        <p className="type-label text-fg-soft">Cuisines</p>
        <ToggleGroup label="Cuisines" multiple defaultValue={['Tacos', 'Noodles']} options={['Tacos', 'Noodles', 'Coffee', { value: 'Sushi', label: 'Sushi', disabled: true }]} />
      </div>
      <div className="flex flex-col items-start gap-2">
        <p className="type-label text-fg-soft">Grid</p>
        <ToggleGroup label="Grid" size="sm" defaultValue="Medium" options={['Small', 'Medium', 'Large']} />
      </div>
    </div>
  )
}

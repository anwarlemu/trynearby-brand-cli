import { RadioGroup } from '@/react/components/ui/RadioGroup'
// A sort order in a row, over a grid of restaurants.

export default function Inline() {
  return (
    <RadioGroup
      label="Sort restaurants"
      inline
      defaultValue="updated"
      options={[
        { value: 'updated', label: 'Updated' },
        { value: 'new', label: 'Newest' },
        { value: 'running', label: 'Longest running' },
      ]}
    />
  )
}

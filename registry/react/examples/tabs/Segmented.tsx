import { Tabs } from '@/react/components/ui/Tabs'
// What to show: a segmented control over the panel for each audience.

export default function Segmented() {
  return (
    <Tabs
      className="w-96 max-w-full"
      label="Audience"
      options={[{ value: 'owners', label: 'Owners' }, { value: 'creators', label: 'Creators' }, { value: 'neighbors', label: 'Neighbors' }]}
      defaultValue="owners"
      panels={{
        owners: <div className="rounded-container bg-surface-raised p-6"><p className="type-ui-strong text-fg">Owners</p><p className="mt-1 type-ui text-fg-muted">Local creators every month, one plan.</p></div>,
        creators: <div className="rounded-container bg-surface-raised p-6"><p className="type-ui-strong text-fg">Creators</p><p className="mt-1 type-ui text-fg-muted">New spots near you, invites by text.</p></div>,
        neighbors: <div className="rounded-container bg-surface-raised p-6"><p className="type-ui-strong text-fg">Neighbors</p><p className="mt-1 type-ui text-fg-muted">The people who walk in after the post.</p></div>,
      }}
    />
  )
}

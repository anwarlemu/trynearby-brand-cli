import { Tabs } from '@/react/components/ui/Tabs'
// A restaurant's sections as line tabs, one of them not ready yet.

export default function Line() {
  return (
    <Tabs
      className="w-full max-w-lg"
      variant="line"
      label="Restaurant sections"
      options={[{ value: 'visits', label: 'Visits' }, { value: 'posts', label: 'Posts' }, { value: 'notes', label: 'Notes' }, { value: 'export', label: 'Export', disabled: true }]}
      defaultValue="visits"
      panels={{
        visits: <p className="type-ui text-fg-muted">48 visits, newest first.</p>,
        posts: <p className="type-ui text-fg-muted">6 posts in this restaurant.</p>,
        notes: <p className="type-ui text-fg-muted">No notes yet.</p>,
      }}
    />
  )
}

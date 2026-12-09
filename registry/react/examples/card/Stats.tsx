import { Card } from '@/react/components/ui/Card'
// Cards for a dashboard: one number each, with what it counts under it.

export default function Stats() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card title="48" description="Visits shipped for Acme this month" />
      <Card title="112" description="Creator visits at Acme Tacos this year" />
      <Card title="6" description="Posts in review this week" />
    </div>
  )
}

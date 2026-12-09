import { Resizable } from '@/react/components/ui/Resizable'
// Restaurants beside the visit that is open, with a grip on the line between them.

export default function Panes() {
  return (
    <Resizable
      className="h-64 w-full max-w-xl rounded-container border border-edge"
      label="Resize restaurants and visit"
      defaultValue={40}
      withHandle
      first={
        <div className="flex h-full flex-col gap-2 p-4">
          <p className="type-label text-fg-soft">Restaurants</p>
          <p className="type-ui text-fg">Acme Tacos</p>
          <p className="type-ui text-fg-muted">Acme Noodles</p>
          <p className="type-ui text-fg-muted">Acme Cafe</p>
        </div>
      }
      second={
        <div className="flex h-full flex-col gap-3 p-4">
          <p className="type-label text-fg-soft">Visit</p>
          <div className="flex-1 rounded-control bg-surface-raised" />
          <p className="type-caption text-fg-muted">Lunch rush at Acme Tacos. Posted today.</p>
        </div>
      }
    />
  )
}

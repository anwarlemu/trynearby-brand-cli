import { Textarea } from '@/react/components/ui/Textarea'
// A brief for a new restaurant: a few lines about what it needs, with a line of help under it.

export default function Brief() {
  return (
    <div className="flex w-96 max-w-full flex-col gap-2">
      <label htmlFor="textarea-brief" className="type-label text-fg-soft">Restaurant brief</label>
      <Textarea id="textarea-brief" name="brief" placeholder="What makes your restaurant worth the walk: the dish, the room, the hours." />
      <p className="type-caption text-fg-muted">The team sees this at the top of the restaurant.</p>
    </div>
  )
}

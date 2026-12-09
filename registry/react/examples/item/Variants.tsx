import { Bookmark, Sparkles } from 'lucide-react'
import { Button } from '@/react/components/ui/Button'
import { Item } from '@/react/components/ui/Item'
// A restaurant in a hairline box with its action, a tighter row on the card's fill, and a plain row.

export default function Variants() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item variant="outline" title="Acme Tacos" description="48 visits in 6 posts, updated today." media={<Bookmark size={20} strokeWidth={1.5} aria-hidden="true" />} actions={<Button variant="secondary" size="sm">Open</Button>} />
      <Item variant="muted" size="sm" title="New comments" description="12 since your last visit." media={<Sparkles size={16} strokeWidth={1.5} aria-hidden="true" />} actions={<Button variant="ghost" size="sm">Review</Button>} />
      <Item title="Weekly digest" description="Every Monday, what shipped and what's next." actions={<Button variant="secondary" size="sm">Turn on</Button>} />
    </div>
  )
}

import { Bookmark, Search } from 'lucide-react'
import { Button } from '@/react/components/ui/Button'
import { Empty } from '@/react/components/ui/Empty'
// A new restaurant with nothing in it yet, and the way to fill it.

export default function Restaurant() {
  return (
    <Empty className="max-w-160" icon={<Bookmark size={20} strokeWidth={1.5} />} title="No visits yet." description="Start from a post in the design system, or bring in what the team already has.">
      <Button><Search size={16} strokeWidth={1.5} aria-hidden="true" />Start a post</Button>
      <Button variant="secondary">Import a list</Button>
    </Empty>
  )
}

import { Heart } from 'lucide-react'
import { cn } from '@/react/lib/cn'

// A neighbor's comment (the home page's "Then the neighborhood talks"): a peach speech bubble with the bubble's drawn
// corner in a 2px ink outline; the words at 14px, then the handle and where it was said in soft ink, and the likes on
// the right. Bubbles float over a drawn scene. Words are sample data: use Acme handles, never a real person's.
export interface CommentBubbleProps {
  text: string
  handle: string
  /** Where it was said ("on a short-video app"). */
  where?: string
  likes?: number
  tone?: 'peach' | 'lavender' | 'white'
  className?: string
}

const FILL = { peach: 'bg-surface-peach', lavender: 'bg-surface-lavender', white: 'bg-surface-raised' }

export function CommentBubble({ text, handle, where, likes, tone = 'peach', className }: CommentBubbleProps) {
  return (
    <figure data-ds="comment-bubble" className={cn('flex w-55 flex-col gap-2 rounded-ds-lg border-2 border-edge-strong px-4 py-3', FILL[tone], className)}>
      <blockquote className="type-ui text-fg">{text}</blockquote>
      <figcaption className="flex items-center gap-1 type-small text-fg-soft">
        <cite className="font-(--ds-font-weight-medium) text-fg not-italic">{handle}</cite>
        {where && <span>· {where}</span>}
        {typeof likes === 'number' && <span className="ml-auto flex items-center gap-1 font-(--ds-font-weight-medium) text-fg"><Heart aria-hidden="true" size={12} strokeWidth={2.5} />{likes}<span className="sr-only">likes</span></span>}
      </figcaption>
    </figure>
  )
}

export default CommentBubble

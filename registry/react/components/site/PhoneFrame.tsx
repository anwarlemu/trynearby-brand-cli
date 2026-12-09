import { Bookmark, Heart, MapPin, MessageCircle, Share2 } from 'lucide-react'
import { PLACEHOLDER_ATTR } from '@/lib/image'
import { cn } from '@/react/lib/cn'

// A phone playing a short video (the home page's .phone): an orange body with a drawn ink edge and a stacked ink
// shadow that gives it depth, an ink screen with the island at its top. Over the picture: two feed tabs at the top, and
// at the foot the poster's handle, the caption and a pill naming the place; down the right, likes, comments, saves and
// shares with their counts. Pass `poster` (an image) or `video` (it plays muted and loops); without them the screen
// keeps a placeholder. The post is sample data: use Acme names, never a real creator's.
export interface PhonePost {
  handle: string
  caption?: string
  /** "Acme Tacos · Pasadena". */
  place?: string
  likes?: string
  comments?: string
  saves?: string
  shares?: string
}

export interface PhoneFrameProps {
  post?: PhonePost
  poster?: string
  video?: string
  /** What the video shows. */
  alt?: string
  /** A line under the phone. */
  note?: string
  className?: string
}

const DEPTH = 'shadow-[inset_0_0_0_3px_var(--ds-color-ink),1px_1px_0_var(--ds-color-ink),2px_2px_0_var(--ds-color-ink),3px_3px_0_var(--ds-color-ink),4px_4px_0_var(--ds-color-ink),5px_5px_0_var(--ds-color-ink),6px_6px_0_var(--ds-color-ink)]'

export function PhoneFrame({ post, poster, video, alt = '', note, className }: PhoneFrameProps) {
  const rail = post ? [[Heart, post.likes], [MessageCircle, post.comments], [Bookmark, post.saves], [Share2, post.shares]] as const : []
  return (
    <figure data-ds="phone-frame" className={cn('flex flex-col items-center gap-4', className)}>
      <div className={cn('relative aspect-[1/2] w-80 max-w-full rounded-phone bg-surface-accent p-2.75', DEPTH)}>
        <div className="relative size-full overflow-hidden rounded-phone-screen bg-(--ds-color-ink) text-(--ds-color-cream)">
          {video
            ? <video src={video} poster={poster} muted autoPlay loop playsInline aria-label={alt} className="absolute inset-0 size-full object-cover" />
            : poster
              ? <img src={poster} alt={alt} className="absolute inset-0 size-full object-cover" />
              : <span {...{ [PLACEHOLDER_ATTR]: '' }} className="absolute inset-0 bg-(--ds-color-ink-raised)" />}
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-(--ds-color-ink)/70" />
          <span aria-hidden="true" className="absolute top-2.5 left-1/2 h-6 w-18 -translate-x-1/2 rounded-full bg-(--ds-color-ink)" />
          {post && (
            <>
              <p aria-hidden="true" className="absolute inset-x-0 top-10 flex justify-center gap-4 type-ui-strong font-(--ds-font-heading)"><span className="opacity-70">Following</span><span>Nearby</span></p>
              <div className="absolute inset-x-3 bottom-5 flex items-end justify-between gap-3">
                <div className="flex min-w-0 flex-col items-start gap-1.5">
                  <p className="flex items-center gap-2 type-ui-strong font-(--ds-font-heading)"><span aria-hidden="true" className="size-6 rounded-full border-2 border-(--ds-color-cream) bg-surface-peach" />{post.handle}</p>
                  {post.caption && <p className="type-ui">{post.caption}</p>}
                  {post.place && <p className="flex items-center gap-1 rounded-full bg-(--ds-color-scrim-ink) py-1 pr-2 pl-1 type-small"><MapPin aria-hidden="true" size={14} strokeWidth={2} className="text-(--ds-color-orange)" />{post.place}</p>}
                </div>
                <ul className="flex shrink-0 flex-col items-center gap-3">
                  {rail.map(([Icon, n], i) => (
                    <li key={i} className="flex flex-col items-center gap-0.5 type-small font-(--ds-font-heading) font-(--ds-font-weight-heading)"><Icon aria-hidden="true" size={26} strokeWidth={2} />{n}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
      {note && <figcaption className="type-ui text-fg-soft">{note}</figcaption>}
    </figure>
  )
}

export default PhoneFrame

import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

// The site's card: a #141414 fill on black with square corners, no border and no shadow, 24px in. `title` is an TryNearby Sans
// Display card title (24/28 at 400, as the site's resource cards), `description` a dim (#B6B6B6) line of ABC Diatype under it, the children the body, and `actions` a row at the foot (a full
// width button in the plan card).
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode
  description?: ReactNode
  /** Buttons or links at the foot. */
  actions?: ReactNode
}

export function Card({ title, description, actions, className, children, ...rest }: CardProps) {
  return (
    <div data-ds="card" {...rest} className={cn('flex flex-col gap-6 rounded-container border-2 border-edge-strong bg-surface-raised p-6 text-fg shadow-ds-card', className)}>
      {(title || description) && (
        <div className="flex flex-col gap-2">
          {title && <h3 className="type-heading-3">{title}</h3>}
          {description && <p className="type-body text-fg-soft">{description}</p>}
        </div>
      )}
      {children}
      {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
    </div>
  )
}

export default Card

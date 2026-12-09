'use client'
import { Carousel } from '@/react/components/ui/Carousel'
// Recent work, three in view on wide visits and one on phones. Placeholders stand in for the pictures.
const work = [
  { title: 'Acme Tacos', meta: 'Tacos, 6 weeks' },
  { title: 'Acme Pizza', meta: 'Noodles, 4 weeks' },
  { title: 'Acme Noodles', meta: 'Tacos, 10 weeks' },
  { title: 'Acme Cafe', meta: 'Bakery, 5 weeks' },
  { title: 'Acme Bakery', meta: 'Bakery, 12 weeks' },
]

export default function Work() {
  return (
    <div className="w-full max-w-238">
      <Carousel
        label="Recent work"
        count={work.length}
        perView={3}
        slide={({ index }) => (
          <div className="flex flex-col gap-3">
            <div className="flex aspect-[4/5] items-end rounded-container bg-surface-raised p-4">
              <span className="type-label text-fg-muted">{`Restaurant ${index + 1}`}</span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="type-ui-strong">{work[index]!.title}</p>
              <p className="type-caption text-fg-muted">{work[index]!.meta}</p>
            </div>
          </div>
        )}
      />
    </div>
  )
}

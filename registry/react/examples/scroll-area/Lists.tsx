import { ScrollArea } from '@/react/components/ui/ScrollArea'
// A long list of restaurants in a short box, and a row of visits that scrolls across.

const PROJECTS = [
  'Acme Tacos',
  'Acme Noodles',
  'Acme Cafe',
  'Acme Bakery',
  'Acme Pizza',
  'Acme billing',
  'Acme help center',
  'Acme settings',
  'Acme search',
  'Acme reports',
  'Acme admin',
  'Acme launch page',
  'Acme pricing page',
  'Acme careers page',
  'Acme docs',
  'Acme status page',
  'Acme emails',
  'Acme icons',
  'Acme motion',
  'Acme illustrations',
]

const SCREENS = ['Visit 1', 'Visit 2', 'Visit 3', 'Visit 4', 'Visit 5', 'Visit 6']

export default function Lists() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <ScrollArea label="Restaurants" className="h-72 rounded-container border border-edge">
        <div className="p-4">
          <p className="type-label text-fg-soft">Restaurants</p>
          <ul className="mt-3">
            {PROJECTS.map((b) => <li key={b} className="border-t border-edge py-2 type-ui text-fg first:border-t-0">{b}</li>)}
          </ul>
        </div>
      </ScrollArea>
      <ScrollArea label="Visits" axis="x" className="rounded-container border border-edge">
        <ul className="flex w-max gap-4 p-4">
          {SCREENS.map((c) => (
            <li key={c} className="flex w-36 shrink-0 flex-col gap-2">
              <div className="aspect-square w-full rounded-control bg-surface-raised" />
              <p className="type-caption text-fg-muted">{c}</p>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  )
}

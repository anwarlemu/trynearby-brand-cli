import { Illustration } from '@/react/components/visuals/Illustration'
// Places: the shops, stands and trucks the site draws its neighborhood with.

const places = ['shop', 'taco-stand', 'walk-in', 'food-truck', 'cafe', 'chicken-shop', 'noodle-bar', 'owner-waving'] as const

export default function Places() {
  return (
    <div className="grid w-full max-w-4xl grid-cols-4 items-end gap-8 max-sm:grid-cols-2">
      {places.map((n) => <Illustration key={n} name={n} className="w-full" />)}
    </div>
  )
}

import { Illustration } from '@/react/components/visuals/Illustration'
// People and things: the neighbors who walk, film and eat, and what they carry.

const names = ['walker', 'couple', 'pointer', 'filmer', 'runner', 'sipper', 'diners', 'creator', 'dog', 'phone', 'hand-filming', 'open-sign', 'tripod', 'burger', 'taco', 'coffee'] as const

export default function People() {
  return (
    <div className="grid w-full max-w-4xl grid-cols-8 items-end gap-6 max-sm:grid-cols-4">
      {names.map((n) => <Illustration key={n} name={n} className="w-full" />)}
    </div>
  )
}

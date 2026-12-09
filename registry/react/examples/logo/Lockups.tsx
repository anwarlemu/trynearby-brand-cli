import { Logo } from '@/react/components/visuals/Logo'
// The pin and the lockup at the bar's height, and the lockup large.

export default function Lockups() {
  return (
    <div className="flex flex-col items-center gap-12">
      <div className="flex items-center gap-12">
        <Logo variant="mark" height={28} />
        <Logo variant="horizontal" height={28} />
      </div>
      <Logo variant="horizontal" height={64} />
    </div>
  )
}

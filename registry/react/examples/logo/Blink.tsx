import { Logo } from '@/react/components/visuals/Logo'
// The blinking pin, as the home page's hero sets it: its eyes close for a moment every few seconds.

export default function Blink() {
  return <Logo variant="mark" height={96} blink label="TryNearby" />
}

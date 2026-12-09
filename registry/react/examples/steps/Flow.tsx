import { SectionHead } from '@/react/components/site/SectionHead'
import { Steps } from '@/react/components/site/Steps'
// How it works, as the home page sets it under its head.

export default function Post() {
  return (
    <div className="flex w-full max-w-5xl flex-col gap-14">
      <SectionHead title="How TryNearby works" intro="For local food spots, and the locals who love them." />
      <Steps steps={[
        { art: 'shop', title: 'A restaurant signs up', text: 'We start getting you discovered by locals right away.' },
        { art: 'hand-filming', title: 'Local creators visit, film and post', text: 'Seen by people who live near you, your next customers.' },
        { art: 'walk-in', title: 'Your neighborhood walks in', text: 'Word of mouth starts to spread.' },
      ]} />
    </div>
  )
}

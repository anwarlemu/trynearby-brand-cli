import { Banner } from '@/react/components/site/Banner'
// The two asks at the foot of the home page: refer an owner, and join as a creator.

export default function Asks() {
  return (
    <div className="flex w-full max-w-5xl flex-col gap-6">
      <Banner art="taco-stand" title="Know an owner who should hear about this?" text="Get $500 for every restaurant that joins. Free to refer, no cap." primary={{ label: 'Refer a restaurant', href: '#' }} secondary={{ label: 'Share', href: '#' }} />
      <Banner tone="lavender" art="hand-filming" title="Make food content near you?" text="Get invites to new local spots by text, eat and post. Free to join, no follower minimum." primary={{ label: 'Join free', href: '#' }} secondary={{ label: 'How it works', href: '#' }} />
    </div>
  )
}

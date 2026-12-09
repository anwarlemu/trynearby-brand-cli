import { Offer } from '@/react/components/site/Offer'
// The offer to restaurant owners, beside the owner waving from his door.

export default function Owners() {
  return (
    <Offer
      art="owner-waving"
      kicker="For restaurant owners"
      title="We bring your neighbors in."
      price="$399/month per location"
      note="No contract, cancel anytime"
      stepsTitle="Your first month"
      steps={[
        { title: 'Sign up', text: 'Tell us about your restaurant. It takes a few minutes.' },
        { title: 'Creators get matched and booked', text: 'Within days, local creators are matched to you and booked.' },
        { title: 'They post within 7 days', text: 'Each creator posts within 7 days of their visit.' },
        { title: 'Updates all along the way', text: 'We text you as visits are booked and videos go live.' },
      ]}
      action={{ label: 'Start growing today', href: '#' }}
    />
  )
}

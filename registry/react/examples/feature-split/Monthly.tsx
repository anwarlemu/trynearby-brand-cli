import { FeatureSplit } from '@/react/components/site/FeatureSplit'
import { PhoneFrame } from '@/react/components/site/PhoneFrame'
// What owners get every month, beside a creator's post on the phone.

export default function Monthly() {
  return (
    <FeatureSplit
      title="What you get every month"
      text="A new group of local creators comes in, eats, films and posts. These are a few from last month."
      points={['Local creators visit and post within 7 days', 'Seen by people who live nearby, on short-video apps', 'Every view, like and save tracked in your dashboard', 'No contract, cancel any time']}
      action={{ label: 'Start growing today', href: '#' }}
      media={<PhoneFrame post={{"handle":"@acme.eats","caption":"ten minutes of total silence","place":"Acme Pita · Westside","likes":"1,890","comments":"145","saves":"312","shares":"86"}} note="From last month's visits" />}
    />
  )
}

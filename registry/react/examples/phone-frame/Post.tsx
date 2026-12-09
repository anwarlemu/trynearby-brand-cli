import { PhoneFrame } from '@/react/components/site/PhoneFrame'
// A creator's post on the phone, as the home page shows last month's visits. Sample post; pass your own poster or video.

export default function Post() {
  return <PhoneFrame post={{"handle":"@acme.eats","caption":"ten minutes of total silence","place":"Acme Pita · Westside","likes":"1,890","comments":"145","saves":"312","shares":"86"}} note="From last month's visits" />
}

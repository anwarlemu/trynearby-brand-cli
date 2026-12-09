import { QaSigns } from '@/react/components/site/QaSigns'
// Questions and answers as the home page hangs them.

export default function Questions() {
  return <QaSigns className="max-w-5xl" items={[{"q":"Do I need to do anything?","a":"Nothing. You just serve the customer when they walk in. We handle all outreach, scheduling and follow-up, and text you whenever a creator books or posts."},{"q":"What is the commitment?","a":"No contracts. It is month to month and you can cancel any time."},{"q":"How quickly will I see results?","a":"Creators visit, film and post within 7 days of signing up."},{"q":"What kind of businesses is this for?","a":"Restaurants, cafes, bakeries and other food and drink spots that want more locals through the door."},{"q":"Where is TryNearby live?","a":"Southern California today, with more cities opening. Vote for yours on the cities page."}]} />
}

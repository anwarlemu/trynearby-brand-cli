import { Text } from '@/react/components/ui/Text'
// shadcn's typography page in the brand: headings, a lead, paragraphs, a quote, a list and inline code, each a step of
// the scale.

export default function Article() {
  return (
    <article className="flex max-w-2xl flex-col">
      <Text variant="label">Owner stories</Text>
      <Text variant="h1" className="mt-4">How Acme Tacos filled its Tuesdays.</Text>
      <Text variant="lead" className="mt-4">One month, eleven creators and the neighbors who came after them.</Text>
      <Text variant="p" className="mt-6">Acme Tacos had a full Friday and an empty Tuesday. The influencers it paid had followers everywhere but the neighborhood.</Text>
      <Text variant="h2" className="mt-10">What the posts showed</Text>
      <Text variant="p" className="mt-4">The people who came in had seen a neighbor eat there. The ones who never came had seen a stranger.</Text>
      <Text variant="blockquote" className="mt-6">Neighbors trust neighbors.</Text>
      <Text variant="h3" className="mt-10">What changed</Text>
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 type-body text-fg">
        <li>Creators who live within a few miles.</li>
        <li>A post within 7 days of every visit.</li>
        <li>A text to the owner when a video goes live.</li>
      </ul>
      <Text variant="h4" className="mt-10">Keep it going</Text>
      <Text variant="p" className="mt-4">Every view lands in the dashboard at <Text variant="code" as="code">acme-tacos</Text>, so the next month starts where this one ended.</Text>
      <Text variant="large" className="mt-6">$399 a month per location.</Text>
      <Text variant="small" className="mt-2">No contract</Text>
      <Text variant="muted" className="mt-1">Cancel any time.</Text>
    </article>
  )
}

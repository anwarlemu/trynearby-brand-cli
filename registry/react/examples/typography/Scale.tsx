import { Text } from '@/react/components/ui/Text'
// Every step of the brand's type scale, with the face, size and line height it takes from the tokens.

export default function Scale() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Display</Text><Text variant="caption">Parkinsans 600, 64px at 1</Text></div>
        <Text variant="display">Word of mouth.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Hero</Text><Text variant="caption">Parkinsans 800, 72px at 1.06</Text></div>
        <Text variant="hero">Word of mouth for local businesses.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 1</Text><Text variant="caption">Parkinsans 600, 64px at 1.06</Text></div>
        <Text variant="h1">How TryNearby works</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 2</Text><Text variant="caption">Parkinsans 600, 40px at 1.2</Text></div>
        <Text variant="h2">Now our neighbors are the ones walking in.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 3</Text><Text variant="caption">Parkinsans 600, 32px at 1.13</Text></div>
        <Text variant="h3">Lines out the door by week three</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 4</Text><Text variant="caption">Parkinsans 600, 20px at 1.2</Text></div>
        <Text variant="h4">A restaurant signs up</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Lead</Text><Text variant="caption">DM Sans 24px at 1.4, soft</Text></div>
        <Text variant="lead">We help local restaurants get discovered by the people who live around them.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Paragraph</Text><Text variant="caption">DM Sans 20px at 1.6</Text></div>
        <Text variant="p">Every month, a new group of local creators comes in to eat, film and post, and their neighbors walk through the door.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Interface</Text><Text variant="caption">DM Sans 16px at 1.5</Text></div>
        <Text variant="ui">Shared with the Acme Tacos team.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Small</Text><Text variant="caption">DM Sans 600, 16px at 1.5</Text></div>
        <Text variant="small">12 new visits</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Muted</Text><Text variant="caption">DM Sans 16px, soft</Text></div>
        <Text variant="muted">Updated 4 minutes ago.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Caption</Text><Text variant="caption">DM Sans 13px at 1.54, soft</Text></div>
        <Text variant="caption">No contract, cancel any time.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Label</Text><Text variant="caption">Parkinsans 600, 16px, sentence case</Text></div>
        <Text variant="label">For restaurant owners</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Code</Text><Text variant="caption">System mono 16px at 1.5</Text></div>
        <Text variant="code">acme-tacos</Text>
      </div>
    </div>
  )
}

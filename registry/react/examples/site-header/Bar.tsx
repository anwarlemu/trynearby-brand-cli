import { SiteHeader } from '@/react/components/site/SiteHeader'
// The bar as the site sets it: two menus, two quiet links and the dark button. Open a menu to see its panel.

const menus = [
  { label: 'For restaurants', art: 'owner-waving', links: [
    { label: 'How it works', href: '#', description: 'Local creators visit, film and post, every month.' },
    { label: 'Results', href: '#', description: 'What changed for owners once their neighbors posted.' },
    { label: 'Pricing', href: '#', description: 'One plan, everything included.' },
  ] },
  { label: 'For creators', art: 'hand-filming', links: [
    { label: 'Become a creator', href: '#', description: 'Free to join, no follower minimum.' },
    { label: 'Rewards', href: '#', description: 'Points and prizes for every visit.' },
  ] },
]

export default function Bar() {
  return (
    <SiteHeader
      menus={menus}
      links={[{ label: 'Refer a restaurant', href: '#' }, { label: 'Log in', href: '#' }]}
      primary={{ label: 'Get started', href: '#' }}
    />
  )
}

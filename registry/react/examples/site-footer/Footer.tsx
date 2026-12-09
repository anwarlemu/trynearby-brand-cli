import { SiteFooter } from '@/react/components/site/SiteFooter'
// The footer as the site sets it: the brand, three columns (one link with a badge) and the street along the bottom.

const columns = [
  { title: 'For restaurants', links: [{ label: 'How it works', href: '#' }, { label: 'Results', href: '#' }, { label: 'Pricing', href: '#' }, { label: 'Cities', href: '#' }, { label: 'Refer a restaurant', href: '#', badge: 'Get $500' }, { label: 'Questions', href: '#' }] },
  { title: 'For creators', links: [{ label: 'Become a creator', href: '#' }, { label: 'Rewards', href: '#' }, { label: 'Sign up free', href: '#' }] },
  { title: 'Company', links: [{ label: 'Log in', href: '#' }, { label: 'Contact us', href: '#' }] },
]

export default function Footer() {
  return (
    <SiteFooter
      about="Local creators for local businesses. Neighbors film the spots near them, and their neighbors walk in."
      columns={columns}
      social={[{ label: 'Instagram', href: '#' }, { label: 'TikTok', href: '#' }]}
      legal={[{ label: '© 2026 TryNearby', href: '#' }, { label: 'Privacy policy', href: '#' }, { label: 'Terms of service', href: '#' }]}
      street={['noodle-bar', 'taco-truck', 'creator', 'cafe']}
    />
  )
}

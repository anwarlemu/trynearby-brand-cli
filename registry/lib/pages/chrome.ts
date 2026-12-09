// The site's bar and footer content, shared by every page template in both flavors. The brand's own words; replace
// them with yours when a page is installed.
export const HEADER = {
	menus: [
		{ label: 'For restaurants', art: 'owner-waving', links: [
			{ label: 'How it works', href: '#how', description: 'Local creators visit, film and post, every month.' },
			{ label: 'Results', href: '#results', description: 'What changed for owners once their neighbors posted.' },
			{ label: 'Pricing', href: '#pricing', description: 'One plan, everything included.' },
		] },
		{ label: 'For creators', art: 'hand-filming', links: [
			{ label: 'Become a creator', href: '/creators', description: 'Free to join, no follower minimum.' },
			{ label: 'Rewards', href: '/creators#rewards', description: 'Points and prizes for every visit.' },
		] },
	],
	links: [{ label: 'Refer a restaurant', href: '/refer' }, { label: 'Log in', href: '/login' }],
	primary: { label: 'Get started', href: '/signup' },
}

export const FOOTER = {
	about: 'Local creators for local businesses. Neighbors film the spots near them, and their neighbors walk in.',
	columns: [
		{ title: 'For restaurants', links: [{ label: 'How it works', href: '#how' }, { label: 'Results', href: '#results' }, { label: 'Pricing', href: '#pricing' }, { label: 'Cities', href: '/cities' }, { label: 'Refer a restaurant', href: '/refer', badge: 'Get $500' }, { label: 'Questions', href: '#questions' }] },
		{ title: 'For creators', links: [{ label: 'Become a creator', href: '/creators' }, { label: 'Rewards', href: '/creators#rewards' }, { label: 'Sign up free', href: '/creators#join' }] },
		{ title: 'Company', links: [{ label: 'Log in', href: '/login' }, { label: 'Contact us', href: '#ask' }] },
	],
	social: [{ label: 'Instagram', href: '#' }, { label: 'TikTok', href: '#' }],
	legal: [{ label: '© 2026 TryNearby', href: '#' }, { label: 'Privacy policy', href: '/privacy' }, { label: 'Terms of service', href: '/terms' }],
	street: ['noodle-bar', 'taco-truck', 'creator', 'cafe'],
}

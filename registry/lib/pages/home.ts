// The home page's content (the site's home, with Acme where the site names real people or places), shared by both
// flavors of the home page template.
export const HOME = {
	hero: {
		badge: 'Backed by Acme Ventures',
		title: 'Word of mouth',
		accent: 'for local businesses.',
		lead: 'We help local restaurants get discovered by the people who live around them.',
		actions: [{ label: 'Start growing today', href: '/signup', arrow: true }, { label: 'Are you a creator?', href: '/creators' }],
		stats: [{ value: '200+', label: 'restaurants on TryNearby' }, { live: 4589, label: 'creator visits through TryNearby' }, { value: '600+', label: 'zip codes with local creators' }],
	},
	quote: {
		scene: ['taco-shop', 'pointer', 'couple', 'filmer'],
		quote: "I was messaging food influencers every week, and most of their followers didn't even live here.",
		turn: 'Now our neighbors are the ones walking in.',
		name: 'Alex Rivera',
		role: 'Owner, Acme Tacos',
	},
	how: {
		title: 'How TryNearby works',
		intro: 'For local food spots, and the locals who love them.',
		steps: [
			{ art: 'shop', title: 'A restaurant signs up', text: 'We start getting you discovered by locals right away.' },
			{ art: 'hand-filming', title: 'Local creators visit, film and post', text: 'Seen by people who live near you, your next customers.' },
			{ art: 'walk-in', title: 'Your neighborhood walks in', text: 'Word of mouth starts to spread.' },
		],
	},
	monthly: {
		title: 'What you get every month',
		text: 'A new group of local creators comes in, eats, films and posts. These are a few from last month.',
		points: ['Local creators visit and post within 7 days', 'Seen by people who live nearby, on short-video apps', 'Every view, like and save tracked in your dashboard', 'No contract, cancel any time'],
		action: { label: 'Start growing today', href: '/signup' },
		post: { handle: '@acme.eats', caption: 'ten minutes of total silence', place: 'Acme Pita · Westside', likes: '1,890', comments: '145', saves: '312', shares: '86' },
		note: "From last month's visits",
	},
	offer: {
		art: 'owner-waving',
		kicker: 'For restaurant owners',
		title: 'We bring your neighbors in.',
		price: '$399/month per location',
		note: 'No contract, cancel anytime',
		stepsTitle: 'Your first month',
		steps: [
			{ title: 'Sign up', text: 'Tell us about your restaurant. It takes a few minutes.' },
			{ title: 'Creators get matched and booked', text: 'Within days, local creators are matched to you and booked.' },
			{ title: 'They post within 7 days', text: 'Each creator posts within 7 days of their visit.' },
			{ title: 'Updates all along the way', text: 'We text you as visits are booked and videos go live.' },
		],
		action: { label: 'Start growing today', href: '/signup' },
	},
	stories: {
		title: 'Hear it from owners',
		intro: 'Owners in your area, and what changed once their neighbors started posting.',
		items: [
			{ name: 'Alex Rivera', place: 'Acme Tacos · Pasadena', result: 'Lines out the door by week three', quote: 'People came in holding their phones, showing us the video.', stats: [{ value: '120K', label: 'local views' }, { value: '14', label: 'creator visits' }] },
			{ name: 'Sam Lee', place: 'Acme Noodles · Torrance', result: 'Our slow Tuesdays filled up', quote: 'Neighbors we had never seen are regulars now.', stats: [{ value: '86K', label: 'local views' }, { value: '11', label: 'creator visits' }] },
			{ name: 'Jordan Park', place: 'Acme Cafe · Long Beach', result: 'Reviews doubled in a month', quote: 'They post, their friends come, and then they post too.', stats: [{ value: '64K', label: 'local views' }, { value: '9', label: 'creator visits' }] },
		],
	},
	plan: {
		title: 'Ready to get your business on TryNearby?',
		art: 'taco-stand',
		plans: [
			{ label: 'Monthly', price: '$399', unit: '/mo per location', note: 'Month to month. Cancel any time.' },
			{ label: 'Quarterly', price: '$332', unit: '/mo per location, billed quarterly', note: 'Billed every three months.', badge: 'Save 17%' },
		],
		head: 'One plan. Everything included.',
		included: ['A new group of creators every month', 'Fully managed creator flow', 'Analytics dashboard and reporting', 'Dedicated account support'],
		action: { label: 'Start growing today', href: '/signup' },
	},
	questions: {
		title: 'Questions and answers',
		items: [
			{ q: 'Do I need to do anything?', a: 'Nothing. You just serve the customer when they walk in. We handle all outreach, scheduling and follow-up, and text you whenever a creator books or posts.' },
			{ q: 'What is the commitment?', a: 'No contracts. It is month to month and you can cancel any time.' },
			{ q: 'How quickly will I see results?', a: 'Creators visit, film and post within 7 days of signing up.' },
			{ q: 'What kind of businesses is this for?', a: 'Restaurants, cafes, bakeries and other food and drink spots that want more locals through the door.' },
			{ q: 'Where is TryNearby live?', a: 'Southern California today, with more cities opening. Vote for yours on the cities page.' },
		],
	},
	ask: { text: 'Send us a note and a real person will get back to you within 24 hours.' },
	banners: [
		{ art: 'taco-stand', title: 'Know an owner who should hear about this?', text: 'Get $500 for every restaurant that joins. Free to refer, no cap.', primary: { label: 'Refer a restaurant', href: '/refer' }, secondary: { label: 'Share', href: '#' }, tone: 'peach' as const },
		{ art: 'hand-filming', title: 'Make food content near you?', text: 'Get invites to new local spots by text, eat and post. Free to join, no follower minimum.', primary: { label: 'Join free', href: '/creators' }, secondary: { label: 'How it works', href: '/creators#how' }, tone: 'lavender' as const },
	],
}

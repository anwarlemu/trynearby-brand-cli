// The creators page's content (the site's /creators), shared by both flavors.
export const CREATORS = {
	hero: { title: 'Try new spots near you.', lead: "Join free and we'll text you invites to new restaurants nearby. Eat, post within 7 days, and earn points and prizes.", art: 'creator-table', action: { label: 'Join free', href: '#join' } },
	how: {
		title: 'How it works',
		intro: 'From sign-up to your first post, it all happens over text.',
		steps: [
			{ art: 'tripod', title: 'Sign up free', text: 'Anyone local with a short-video account. No follower minimum.' },
			{ art: 'phone', title: 'Text us', text: 'Send your name to the number on the form. We never spam.' },
			{ art: 'taco-stand', title: 'Get invites by text', text: 'New spots near you, matched to where you are and what you like.' },
			{ art: 'burger', title: 'Eat good food and post', text: 'Visit, film your usual content and post within 7 days.' },
		],
	},
	join: { title: 'Join as a creator', intro: 'Free to join. No follower minimum.', provider: 'Continue with Google', submit: 'Create account' },
	perks: {
		title: 'What you get',
		art: 'food-truck',
		items: [
			{ title: 'Spots picked for you', text: 'Matched to where you are and what you like to post.' },
			{ title: "You're the guest", text: 'The restaurant hosts your visit. You bring the appetite.' },
			{ title: 'Points and prizes', text: 'Every visit counts toward creator rewards.' },
			{ title: 'No back and forth', text: 'We handle the scheduling and follow-ups, all over text.' },
		],
	},
	questions: {
		title: 'Questions and answers',
		items: [
			{ q: 'Do I need a lot of followers?', a: 'No. We care about local reach, not follower count.' },
			{ q: 'Does it cost anything?', a: 'No. Joining is free.' },
			{ q: 'What do I get?', a: 'New spots to try near you, points and prizes for every visit, and a community of locals doing the same.' },
		],
	},
	closing: { title: 'Your next favorite spot is a text away.', text: "A few short steps, right on this page. Text us your name at the end, and we'll start sending you invites.", art: 'open-sign', action: { label: 'Join free', href: '#join' } },
}

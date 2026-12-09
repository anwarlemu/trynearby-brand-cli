import { NavigationMenu } from '@/react/components/ui/NavigationMenu'
import { NavigationMenuItem } from '@/react/components/ui/NavigationMenuItem'
import { NavigationMenuLink } from '@/react/components/ui/NavigationMenuLink'
// The site's top navigation: the owners' and the creators' menus open panels of links, cities and refer are plain links.
// Point at For restaurants, then move to For creators: it switches at once.
const work = [
  { title: 'How it works', description: 'Local creators visit, film and post.' },
  { title: 'Results', description: 'What changed once neighbors posted.' },
  { title: 'Pricing', description: 'One plan, everything included.' },
  { title: 'Questions', description: 'Answers before you sign up.' },
]
const team = [
  { title: 'Become a creator', description: 'Free to join, no follower minimum.' },
  { title: 'Rewards', description: 'Points and prizes for every visit.' },
  { title: 'Sign up free', description: 'Invites start coming by text.' },
]

export default function Site() {
  return (
    <div className="min-h-80">
      <NavigationMenu label="Site">
        <NavigationMenuItem label="For restaurants" width="440px">
          <div className="grid gap-1 sm:grid-cols-2">
            {work.map((l) => <NavigationMenuLink key={l.title} href="#" title={l.title} description={l.description} />)}
          </div>
        </NavigationMenuItem>
        <NavigationMenuItem label="For creators" width="280px">
          <div className="grid gap-1">
            {team.map((l) => <NavigationMenuLink key={l.title} href="#" title={l.title} description={l.description} />)}
          </div>
        </NavigationMenuItem>
        <NavigationMenuItem label="Cities" href="#" />
        <NavigationMenuItem label="Refer" href="#" />
      </NavigationMenu>
    </div>
  )
}

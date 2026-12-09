import { NavigationMenu } from '@/react/components/ui/NavigationMenu'
import { NavigationMenuItem } from '@/react/components/ui/NavigationMenuItem'
import { NavigationMenuLink } from '@/react/components/ui/NavigationMenuLink'
// The site's top navigation: the work and the team open panels of links, articles and contact are plain links. Point
// at Work, then move to Team: it switches at once.
const work = [
  { title: 'Tacos', description: 'Posts, interfaces and the system under them.' },
  { title: 'Noodles', description: 'The mark, the type and the voice.' },
  { title: 'Coffee', description: 'What to build first, and why.' },
  { title: 'Bakery', description: 'Full-stack, from the first commit to launch.' },
]
const team = [
  { title: 'About', description: 'How the team works.' },
  { title: 'Careers', description: 'Open roles on the team.' },
  { title: 'Process', description: 'From the first call to shipped.' },
]

export default function Site() {
  return (
    <div className="min-h-80">
      <NavigationMenu label="Site">
        <NavigationMenuItem label="Work" width="440px">
          <div className="grid gap-1 sm:grid-cols-2">
            {work.map((l) => <NavigationMenuLink key={l.title} href="#" title={l.title} description={l.description} />)}
          </div>
        </NavigationMenuItem>
        <NavigationMenuItem label="Team" width="280px">
          <div className="grid gap-1">
            {team.map((l) => <NavigationMenuLink key={l.title} href="#" title={l.title} description={l.description} />)}
          </div>
        </NavigationMenuItem>
        <NavigationMenuItem label="Articles" href="#" />
        <NavigationMenuItem label="Contact" href="#" />
      </NavigationMenu>
    </div>
  )
}

import { Breadcrumb } from '@/react/components/ui/Breadcrumb'
// A visit inside a restaurant, with the way back.

export default function Restaurant() {
  return (
    <Breadcrumb
      className="max-w-full"
      items={[
        { label: 'Restaurants', href: '#restaurants' },
        { label: 'Acme Tacos', href: '#acme-onboarding' },
        { label: 'Signup, second step' },
      ]}
    />
  )
}

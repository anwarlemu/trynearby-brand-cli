import { Table } from '@/react/components/ui/Table'
// A team's restaurants: what each holds and when it last changed, with a total under them.

const PROJECTS = [
  { name: 'Acme Tacos', visits: 48, posts: 12, updated: 'Today' },
  { name: 'Acme Noodles', visits: 112, posts: 9, updated: 'Yesterday' },
  { name: 'Acme Cafe', visits: 36, posts: 21, updated: '3 days ago' },
  { name: 'Acme Pizza', visits: 27, posts: 8, updated: 'Last week' },
]

export default function Restaurants() {
  return (
    <Table>
      <caption>Restaurants for Acme.</caption>
      <thead>
        <tr>
          <th>Restaurant</th>
          <th className="text-right">Visits</th>
          <th className="text-right">Posts</th>
          <th>Updated</th>
        </tr>
      </thead>
      <tbody>
        {PROJECTS.map((b) => (
          <tr key={b.name} data-state={b.name === 'Acme Tacos' ? 'selected' : undefined}>
            <td>{b.name}</td>
            <td className="text-right">{b.visits}</td>
            <td className="text-right">{b.posts}</td>
            <td className="text-fg-muted">{b.updated}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td>Total</td>
          <td className="text-right">223</td>
          <td className="text-right">50</td>
          <td />
        </tr>
      </tfoot>
    </Table>
  )
}

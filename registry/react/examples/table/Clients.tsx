import { Button } from '@/react/components/ui/Button'
import { Table } from '@/react/components/ui/Table'
// Creators in a hairline frame, each row with its action at the end; it scrolls sideways on a phone.

const CLIENTS = [
  { name: 'Acme', restaurants: 6, added: 'Jan 12' },
  { name: 'Acme Labs', restaurants: 3, added: 'Feb 3' },
  { name: 'Acme Goods', restaurants: 2, added: 'Mar 21' },
]

export default function Creators() {
  return (
    <Table framed label="Creators">
      <thead>
        <tr>
          <th>Creator</th>
          <th className="text-right">Restaurants</th>
          <th>Partner since</th>
          <th><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        {CLIENTS.map((b) => (
          <tr key={b.name}>
            <td>{b.name}</td>
            <td className="text-right">{b.restaurants}</td>
            <td className="text-fg-muted">{b.added}</td>
            <td className="text-right"><Button variant="secondary" size="sm">View work</Button></td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

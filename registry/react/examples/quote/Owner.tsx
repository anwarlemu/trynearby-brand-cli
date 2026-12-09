import { Quote } from '@/react/components/site/Quote'
// An owner's word with the shop and its neighbors drawn above. Sample words.

export default function Owner() {
  return (
    <Quote
      scene={['taco-shop', 'pointer', 'couple', 'filmer']}
      quote="I was messaging food influencers every week, and most of their followers didn't even live here."
      turn="Now our neighbors are the ones walking in."
      name="Alex Rivera"
      role="Owner, Acme Tacos"
    />
  )
}

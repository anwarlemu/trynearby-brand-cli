import { PlanCard } from '@/react/components/site/PlanCard'
// The one plan, monthly or quarterly, beside the taco stand. Switch the period: the thumb slides and the price changes.

export default function Plan() {
  return (
    <PlanCard
      className="max-w-5xl"
      art="taco-stand"
      plans={[{"label":"Monthly","price":"$399","unit":"/mo per location","note":"Month to month. Cancel any time."},{"label":"Quarterly","price":"$332","unit":"/mo per location, billed quarterly","note":"Billed every three months.","badge":"Save 17%"}]}
      title="One plan. Everything included."
      included={["A new group of creators every month","Fully managed creator post","Analytics dashboard and reporting","Dedicated account support"]}
      action={{ label: 'Start growing today', href: '#' }}
    />
  )
}

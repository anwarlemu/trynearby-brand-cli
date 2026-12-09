import { StoryCards } from '@/react/components/site/StoryCards'
// Three owners' results, in peach, lavender and white. Sample numbers.

export default function Owners() {
  return <StoryCards className="max-w-5xl" stories={[{"name":"Alex Rivera","place":"Acme Tacos · Pasadena","result":"Lines out the door by week three","quote":"People came in holding their phones, showing us the video.","stats":[{"value":"120K","label":"local views"},{"value":"14","label":"creator visits"}]},{"name":"Sam Lee","place":"Acme Noodles · Torrance","result":"Our slow Tuesdays filled up","quote":"Neighbors we had never seen are regulars now.","stats":[{"value":"86K","label":"local views"},{"value":"11","label":"creator visits"}]},{"name":"Jordan Park","place":"Acme Cafe · Long Beach","result":"Reviews doubled in a month","quote":"They post, their friends come, and then they post too.","stats":[{"value":"64K","label":"local views"},{"value":"9","label":"creator visits"}]}]} />
}

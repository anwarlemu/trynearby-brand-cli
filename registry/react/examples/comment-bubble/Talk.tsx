import { CommentBubble } from '@/react/components/site/CommentBubble'
import { Illustration } from '@/react/components/visuals/Illustration'
// Then the neighborhood talks: comments float over the drawn street. Sample words and handles.

export default function Talk() {
  return (
    <div className="relative flex w-full max-w-5xl items-end justify-center gap-6 pt-28">
      <Illustration name="walker" className="w-24" />
      <Illustration name="chicken-shop" className="w-80" />
      <Illustration name="sipper" className="w-24" />
      <Illustration name="diners" className="w-40 max-sm:hidden" />
      <Illustration name="runner" className="w-32 max-sm:hidden" />
      <CommentBubble className="absolute top-0 left-1/2" text="Wait, this is two blocks from me. Going tonight." handle="acme_neighbor" where="short video" likes={24} />
    </div>
  )
}

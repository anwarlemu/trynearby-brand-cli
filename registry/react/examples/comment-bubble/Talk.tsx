import { CommentBubble } from '@/react/components/site/CommentBubble'
import { Illustration } from '@/react/components/visuals/Illustration'
// Then the neighborhood talks: comments float over the drawn street. Sample words and handles.

export default function Talk() {
  return (
    <div className="relative flex w-full max-w-5xl items-end justify-center gap-6 pt-28">
      <div className="w-24"><Illustration name="walker" eager /></div>
      <div className="w-80"><Illustration name="chicken-shop" eager /></div>
      <div className="w-24"><Illustration name="sipper" eager /></div>
      <div className="w-40 max-sm:hidden"><Illustration name="diners" eager /></div>
      <div className="w-32 max-sm:hidden"><Illustration name="runner" eager /></div>
      <div className="absolute top-0 left-1/2"><CommentBubble text="Wait, this is two blocks from me. Going tonight." handle="acme_neighbor" where="short video" likes={24} /></div>
    </div>
  )
}

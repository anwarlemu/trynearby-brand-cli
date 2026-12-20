/**
 * <tn-comment-bubble>

 */
export declare class CommentBubble extends HTMLElement {
  text: string;
  handle: string;
  where?: string | undefined;
  likes?: number | undefined;
  tone: "peach" | "lavender" | "white";
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-comment-bubble': CommentBubble;
  }
}

/**
 * <tn-section-head>
 * @slot title The title, in place of `heading` (for an accent word).
 */
export declare class SectionHead extends HTMLElement {
  heading: string;
  intro?: string | undefined;
  kicker?: string | undefined;
  align: "left" | "center";
  as: "h1" | "h2" | "h3";
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-section-head': SectionHead;
  }
}

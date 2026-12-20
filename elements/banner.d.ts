/**
 * <tn-banner>

 */
export declare class Banner extends HTMLElement {
  heading: string;
  text?: string | undefined;
  primary?: { label: string; href: string; } | undefined;
  secondary?: { label: string; href: string; } | undefined;
  art?: string | undefined;
  tone: "peach" | "lavender";
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-banner': Banner;
  }
}

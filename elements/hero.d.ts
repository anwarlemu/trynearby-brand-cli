export interface HeroAction { label: string; href: string; variant?: string; arrow?: boolean }
/**
 * <tn-hero>
 * @slot (default) Under the pin (the stats).
 * @slot badge The small line above the headline, in place of `badge`.
 */
export declare class Hero extends HTMLElement {
  heading: string;
  accent?: string | undefined;
  lead?: string | undefined;
  badge?: string | undefined;
  actions: HeroAction[];
  pin: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-hero': Hero;
  }
}

/**
 * <tn-feature-split>
 * @slot media The picture side (a phone, a drawing).
 */
export declare class FeatureSplit extends HTMLElement {
  heading: string;
  text?: string | undefined;
  points: string[];
  action?: { label: string; href: string; } | undefined;
  flip: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-feature-split': FeatureSplit;
  }
}

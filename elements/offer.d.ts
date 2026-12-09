export interface OfferStep { title: string; text?: string }
/**
 * <tn-offer>

 */
export declare class Offer extends HTMLElement {
  kicker?: string | undefined;
  heading: string;
  price?: string | undefined;
  note?: string | undefined;
  stepsTitle?: string | undefined;
  steps: OfferStep[];
  action?: { label: string; href: string; } | undefined;
  art?: string | undefined;
  flip: boolean;
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-offer': Offer;
  }
}

/**
 * <tn-quote>

 */
export declare class Quote extends HTMLElement {
  quote: string;
  turn?: string | undefined;
  name: string;
  personRole?: string | undefined;
  face?: string | undefined;
  scene: string[];
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-quote': Quote;
  }
}

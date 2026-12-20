export interface Qa { q: string; a: string }
/**
 * <tn-qa-signs>

 */
export declare class QaSigns extends HTMLElement {
  items: Qa[];
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-qa-signs': QaSigns;
  }
}

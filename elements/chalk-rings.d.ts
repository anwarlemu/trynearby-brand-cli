/**
 * <tn-chalk-rings>

 */
export declare class ChalkRings extends HTMLElement {
  rings: number;
  start: number;
  gap: number;
  stroke: number;
  onColor: boolean;
  turning: boolean;
  pin?: number | undefined;
  ripples: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-chalk-rings': ChalkRings;
  }
}

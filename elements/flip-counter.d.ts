/**
 * <tn-flip-counter>

 */
export declare class FlipCounter extends HTMLElement {
  value: number;
  suffix?: string | undefined;
  group: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-flip-counter': FlipCounter;
  }
}

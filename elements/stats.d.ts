export interface Stat { value?: string; live?: number; label: string }
/**
 * <tn-stats>

 */
export declare class Stats extends HTMLElement {
  stats: Stat[];
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-stats': Stats;
  }
}

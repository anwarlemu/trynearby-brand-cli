export interface Step { art?: string; title: string; text?: string }
/**
 * <tn-steps>

 */
export declare class Steps extends HTMLElement {
  steps: Step[];
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-steps': Steps;
  }
}

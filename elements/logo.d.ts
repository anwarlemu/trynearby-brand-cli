export type LogoVariant = 'mark' | 'horizontal'
export type LogoTone = 'color' | 'ink' | 'cream'
/**
 * <tn-logo>

 */
export declare class Logo extends HTMLElement {
  variant: LogoVariant;
  tone: LogoTone;
  height: number;
  blink: boolean;
  label: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-logo': Logo;
  }
}

export interface PhonePost { handle: string; caption?: string; place?: string; likes?: string; comments?: string; saves?: string; shares?: string }
/**
 * <tn-phone-frame>

 */
export declare class PhoneFrame extends HTMLElement {
  post?: PhonePost | undefined;
  poster?: string | undefined;
  video?: string | undefined;
  alt: string;
  note?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-phone-frame': PhoneFrame;
  }
}

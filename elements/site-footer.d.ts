export interface SiteFooterColumn { title: string; links: SiteFooterLink[] }
export interface SiteFooterLink { label: string; href: string; badge?: string }
/**
 * <tn-site-footer>

 */
export declare class SiteFooter extends HTMLElement {
  about?: string | undefined;
  columns: SiteFooterColumn[];
  social: SiteFooterLink[];
  legal: SiteFooterLink[];
  street: string[];
  artBase: string;
  homeHref: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-site-footer': SiteFooter;
  }
}

export interface SiteHeaderMenu { label: string; links: SiteHeaderLink[]; art?: string }
export interface SiteHeaderLink { label: string; href: string; description?: string }
/**
 * <tn-site-header>

 */
export declare class SiteHeader extends HTMLElement {
  menus: SiteHeaderMenu[];
  links: SiteHeaderLink[];
  primary?: SiteHeaderLink | undefined;
  homeHref: string;
  artBase: string;
  fixed: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-site-header': SiteHeader;
  }
}

export interface Crumb { label: string, href?: string }
/**
 * <tn-breadcrumb>
 * @fires navigate A step back was clicked (detail.crumb, detail.event).
 */
export declare class Breadcrumb extends HTMLElement {
  items: Crumb[];
  label: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-breadcrumb': Breadcrumb;
  }
}

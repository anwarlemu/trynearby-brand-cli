export interface NavigationMenuEntry extends HTMLElement { focusTrigger(): void }
/**
 * <tn-navigation-menu>
 * @slot (default) The entries: <tn-navigation-menu-item>.
 */
export declare class NavigationMenu extends HTMLElement {
  label: string;
  active: Element | null;
  entries(): NavigationMenuEntry[];
  setActive(item: Element | null): void;
  move(from: Element, step: number): void;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-navigation-menu': NavigationMenu;
  }
}

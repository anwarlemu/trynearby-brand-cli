/**
 * <tn-menubar-menu>
 * @slot (default) The rows.
 */
export declare class MenubarMenu extends HTMLElement {
  label: string;
  width: string;
  focusTrigger(): void;
  openMenu(focus?: "first" | "last" | "none", keyboard?: boolean): Promise<void>;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-menubar-menu': MenubarMenu;
  }
}

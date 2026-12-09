export type AccordionValue = string | string[] | null
/**
 * <tn-accordion>
 * @fires input A row opened or closed (read `value`).
 * @fires change A row opened or closed (read `value`).
 * @slot (default) The rows: <tn-accordion-item>.
 */
export declare class Accordion extends HTMLElement {
  multiple: boolean;
  value: AccordionValue;
  isOpen(v: string): boolean;
  toggle(v: string): void;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-accordion': Accordion;
  }
}

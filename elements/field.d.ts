/**
 * <tn-field>
 * @slot (default) The control: <tn-input>, <tn-textarea>, <tn-native-select>, or any input.
 */
export declare class Field extends HTMLElement {
  label: string;
  description?: string | undefined;
  error?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-field': Field;
  }
}

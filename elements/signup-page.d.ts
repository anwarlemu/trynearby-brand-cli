/**
 * <tn-signup-page>
 * @fires submit detail is { email, password }.
 * @fires provider The provider button was pressed.
 */
export declare class SignupPage extends HTMLElement {
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-signup-page': SignupPage;
  }
}

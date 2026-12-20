/**
 * <tn-ask-card>
 * @fires submit detail is { name, email, message }.
 */
export declare class AskCard extends HTMLElement {
  heading: string;
  text?: string | undefined;
  art?: string | undefined;
  submitLabel: string;
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-ask-card': AskCard;
  }
}

export interface Plan { label: string; price: string; unit?: string; note?: string; badge?: string }
/**
 * <tn-plan-card>
 * @fires change detail.index is the chosen plan.
 */
export declare class PlanCard extends HTMLElement {
  plans: Plan[];
  heading?: string | undefined;
  included: string[];
  action?: { label: string; href: string; } | undefined;
  art?: string | undefined;
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-plan-card': PlanCard;
  }
}

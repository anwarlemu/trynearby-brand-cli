export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ink'
export type BadgeDot = 'on' | 'off'
/**
 * <tn-badge>
 * @slot (default) The word.
 */
export declare class Badge extends HTMLElement {
  variant: BadgeVariant;
  dot?: BadgeDot | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-badge': Badge;
  }
}

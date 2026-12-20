export type NeighborhoodHouse = 'house-left' | 'houses' | 'house-tall' | 'house-right'
/**
 * <tn-neighborhood>

 */
export declare class Neighborhood extends HTMLElement {
  houses: NeighborhoodHouse[];
  artBase?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-neighborhood': Neighborhood;
  }
}

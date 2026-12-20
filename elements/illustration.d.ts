export type ArtName = "shop" | "walk-in" | "taco-stand" | "food-truck" | "taco-truck" | "cafe" | "cafe-marks" | "chicken-shop" | "chicken-shop-marks" | "noodle-bar" | "noodle-bar-marks" | "taco-shop" | "taco-shop-sign-marks" | "taco-shop-owner-marks" | "taco-shop-hand" | "owner-waving" | "house-left" | "house-right" | "house-tall" | "houses" | "house-left-lit" | "house-right-lit" | "house-tall-lit" | "houses-lit" | "couple" | "pointer" | "filmer" | "filmer-marks" | "walker" | "runner" | "runner-lines" | "runner-marks" | "sipper" | "diners" | "diners-marks" | "creator" | "creator-marks" | "creator-table" | "long-table" | "long-table-marks" | "dog" | "dog-marks" | "phone" | "hand-filming" | "open-sign" | "tripod" | "burger" | "taco" | "pizza" | "coffee" | "churros" | "horchata" | "lantern-1" | "lantern-2" | "lantern-3" | "lantern-4" | "steam-1" | "steam-2" | "flash" | "mission" | "craftsman-house" | "burger-stand" | "spanish-house" | "tower" | "bungalow" | "pier-shop" | "mission-bells" | "barn" | "church" | "corner-shops" | "lifeguard-tower" | "row-houses" | "cable-car" | "bridge" | "burger-patio" | "salad-patio" | "noodle-patio" | "sushi-patio" | "lamp" | "lamp-marks" | "tree" | "creator-table-marks" | "rider" | "rider-filming" | "rider-marks" | "chili" | "elote" | "guacamole" | "cap" | "gift-card" | "trophy" | "wheel-back" | "wheel-front"
/**
 * <tn-illustration>

 */
export declare class Illustration extends HTMLElement {
  name: "shop" | "walk-in" | "taco-stand" | "food-truck" | "taco-truck" | "cafe" | "cafe-marks" | "chicken-shop" | "chicken-shop-marks" | "noodle-bar" | "noodle-bar-marks" | "taco-shop" | "taco-shop-sign-marks" | "taco-shop-owner-marks" | "taco-shop-hand" | "owner-waving" | "house-left" | "house-right" | "house-tall" | "houses" | "house-left-lit" | "house-right-lit" | "house-tall-lit" | "houses-lit" | "couple" | "pointer" | "filmer" | "filmer-marks" | "walker" | "runner" | "runner-lines" | "runner-marks" | "sipper" | "diners" | "diners-marks" | "creator" | "creator-marks" | "creator-table" | "long-table" | "long-table-marks" | "dog" | "dog-marks" | "phone" | "hand-filming" | "open-sign" | "tripod" | "burger" | "taco" | "pizza" | "coffee" | "churros" | "horchata" | "lantern-1" | "lantern-2" | "lantern-3" | "lantern-4" | "steam-1" | "steam-2" | "flash" | "mission" | "craftsman-house" | "burger-stand" | "spanish-house" | "tower" | "bungalow" | "pier-shop" | "mission-bells" | "barn" | "church" | "corner-shops" | "lifeguard-tower" | "row-houses" | "cable-car" | "bridge" | "burger-patio" | "salad-patio" | "noodle-patio" | "sushi-patio" | "lamp" | "lamp-marks" | "tree" | "creator-table-marks" | "rider" | "rider-filming" | "rider-marks" | "chili" | "elote" | "guacamole" | "cap" | "gift-card" | "trophy" | "wheel-back" | "wheel-front";
  alt: string;
  base?: string | undefined;
  eager: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-illustration': Illustration;
  }
}

// Owner photo drop-in map. Replace with owner-approved photo.
// Hero: 1600x900. Every other slot: 1200x800.
export const CAFE_IMAGE_FILES = {
  hero: "hero.jpg", // 1600x900
  about: "about.jpg", // 1200x800
  food: "food.jpg", // 1200x800
  "gallery-1": "gallery-1.jpg", // 1200x800
  "gallery-2": "gallery-2.jpg", // 1200x800
  "gallery-3": "gallery-3.jpg", // 1200x800
  "gallery-4": "gallery-4.jpg", // 1200x800
  events: "events.jpg", // 1200x800
  "qr-menu": "qr-menu.jpg", // 1200x800
} as const;
export type CafeImageSlot = keyof typeof CAFE_IMAGE_FILES;
export const CAFE_IMAGE_PATHS: Record<CafeImageSlot, string> = Object.fromEntries(
  Object.entries(CAFE_IMAGE_FILES).map(([slot, file]) => [slot, `/images/${file}`]),
) as Record<CafeImageSlot, string>;
export const CAFE_IMAGE_PLACEHOLDER = "/images/cafe-photo-placeholder.svg";

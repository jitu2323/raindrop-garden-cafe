// Sample assets are stored in /public/images as optimized WebP files.
// Replace with owner-approved photo.
export const CAFE_IMAGE_FILES = {
  hero: "hero.webp", // 1536x1024
  // Replace with owner-approved photo.
  about: "about.webp", // 1200x800
  // Replace with owner-approved photo.
  food: "food.webp", // 1200x800
  // Replace with owner-approved photo.
  "gallery-1": "gallery-1.webp", // 1200x800
  // Replace with owner-approved photo.
  "gallery-2": "gallery-2.webp", // 1200x800
  // Replace with owner-approved photo.
  "gallery-3": "gallery-3.webp", // 1200x800
  // Replace with owner-approved photo.
  "gallery-4": "gallery-4.webp", // 1200x800
} as const;

export type CafeImageSlot = keyof typeof CAFE_IMAGE_FILES;

export const CAFE_IMAGE_PATHS: Record<CafeImageSlot, string> = Object.fromEntries(
  Object.entries(CAFE_IMAGE_FILES).map(([slot, file]) => [slot, `/images/${file}`]),
) as Record<CafeImageSlot, string>;

// Use an existing local WebP if a requested sample asset fails to load.
export const CAFE_IMAGE_PLACEHOLDER = "/images/about.webp";
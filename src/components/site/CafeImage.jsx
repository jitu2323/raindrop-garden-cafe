import { useState } from "react";
import {
  CAFE_IMAGE_PATHS,
  CAFE_IMAGE_PLACEHOLDER,
} from "../../../lib/images.ts";

const DETAILS = {
  hero: {
    alt: "Sample image: outdoor garden cafe courtyard with wooden tables and warm string lights",
    width: 1536,
    height: 1024,
  },
  about: {
    alt: "Sample image: garden cafe table for two with a lantern and potted plants",
    width: 1200,
    height: 800,
  },
  food: {
    alt: "Sample image: chicken strips, wings and fries on a wooden garden cafe table",
    width: 1200,
    height: 800,
  },
  "gallery-1": {
    alt: "Sample image: outdoor garden seating beneath trees and warm string lights",
    width: 1200,
    height: 800,
  },
  "gallery-2": {
    alt: "Sample image: indoor cafe corner with wooden furniture and warm pendant lights",
    width: 1200,
    height: 800,
  },
  "gallery-3": {
    alt: "Sample image: long outdoor gathering table decorated with flowers and string lights",
    width: 1200,
    height: 800,
  },
  "gallery-4": {
    alt: "Sample image: cup of tea, small potted plant and blank menu card on a wooden table",
    width: 1200,
    height: 800,
  },
};

export function SampleImageLabel({ position = "top-right" }) {
  const positionClass = position === "bottom-right" ? "bottom-3 right-3" : "right-3 top-3";

  return (
    <span
      aria-label="Sample image"
      className={`pointer-events-none absolute z-20 rounded border border-white/20 bg-black/75 px-2 py-1 text-[11px] font-medium leading-none text-white shadow-[0_2px_12px_rgba(0,0,0,0.45)] backdrop-blur-sm ${positionClass}`}
    >
      Sample image
    </span>
  );
}

export default function CafeImage({ slot, className = "", priority = false, showLabel = true }) {
  const details = DETAILS[slot] || {
    alt: "Sample image: garden cafe atmosphere",
    width: 1200,
    height: 800,
  };
  const [src, setSrc] = useState(CAFE_IMAGE_PATHS[slot] || CAFE_IMAGE_PLACEHOLDER);
  const useFallback = () => {
    setSrc((current) => current === CAFE_IMAGE_PLACEHOLDER ? current : CAFE_IMAGE_PLACEHOLDER);
  };

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#173b2c] ${className}`}>
      {/* Replace with owner-approved photo. */}
      <img
        src={src}
        alt={details.alt}
        width={details.width}
        height={details.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={useFallback}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {showLabel && <SampleImageLabel />}
    </div>
  );
}
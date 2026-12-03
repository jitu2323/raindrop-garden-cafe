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

export default function CafeImage({ slot, className = "", priority = false }) {
  const details = DETAILS[slot] || {
    alt: "Sample image: garden cafe atmosphere",
    width: 1200,
    height: 800,
  };
  const [src, setSrc] = useState(CAFE_IMAGE_PATHS[slot] || CAFE_IMAGE_PLACEHOLDER);
  const [isFallback, setIsFallback] = useState(false);

  const useFallback = () => {
    if (!isFallback) {
      setIsFallback(true);
      setSrc(CAFE_IMAGE_PLACEHOLDER);
    }
  };

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#173b2c] ${className}`}>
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
      {!isFallback && (
        <span className="absolute bottom-3 left-3 z-10 rounded bg-black/45 px-2 py-1 text-[11px] font-medium leading-none text-white/90">
          Sample image
        </span>
      )}
    </div>
  );
}

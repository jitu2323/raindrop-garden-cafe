import { useEffect, useState } from "react";
import { CAFE_IMAGE_PATHS, CAFE_IMAGE_PLACEHOLDER } from "../../../lib/images.ts";

const DETAILS = {
  hero: ["Illustrative garden cafe hero background", 145],
  about: ["Raindrop Garden Cafe outdoor setting photo", 125],
  food: ["Raindrop Garden Cafe food photo", 165],
  "gallery-1": ["Raindrop Garden Cafe garden gallery photo", 110],
  "gallery-2": ["Raindrop Garden Cafe seating gallery photo", 135],
  "gallery-3": ["Raindrop Garden Cafe dining gallery photo", 155],
  "gallery-4": ["Raindrop Garden Cafe cafe gallery photo", 175],
};

export default function CafeImage({ slot, className = "", priority = false }) {
  const [failed, setFailed] = useState(false);
  const [language, setLanguage] = useState("en");
  useEffect(() => {
    const read = () => {
      try { setLanguage(window.localStorage.getItem("raindrop-language") === "bn" ? "bn" : "en"); }
      catch { setLanguage("en"); }
    };
    read();
    window.addEventListener("raindrop-language-change", read);
    return () => window.removeEventListener("raindrop-language-change", read);
  }, []);
  const [alt, angle] = DETAILS[slot] || ["Raindrop Garden Cafe photo", 145];
  const HERO_BACKGROUND = "https://media.base44.com/images/public/6b0f20c66600bd0862e7271c/eeedf4eca683b475ab4af9c8f494cbfa_generated_image.png";
  const src = failed ? CAFE_IMAGE_PLACEHOLDER : slot === "hero" ? HERO_BACKGROUND : CAFE_IMAGE_PATHS[slot];
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ backgroundImage: `linear-gradient(${angle}deg, #123c2c 0%, #527b64 54%, #a6bba2 100%)` }}>
      <img
        src={src}
        alt={alt}
        width={slot === "hero" ? 1600 : 1200}
        height={slot === "hero" ? 900 : 800}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => { if (!failed) setFailed(true); }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {failed && <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-br from-[#123c2c]/35 via-[#527b64]/20 to-[#a6bba2]/30 p-5">
        <span className="rounded-full border border-white/25 bg-black/20 px-3 py-2 text-[0.62rem] tracking-[0.18em] text-white/90 backdrop-blur-sm">
          {language === "bn" ? "ছবি শীঘ্রই আসছে" : "Cafe photo coming soon"}
        </span>
      </div>}
    </div>
  );
}

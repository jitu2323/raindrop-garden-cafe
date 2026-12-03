import { useEffect, useState } from "react";
import { CAFE_IMAGE_PLACEHOLDER } from "../../../lib/images.ts";

const DETAILS = {
  hero: ["Illustrative image: garden cafe atmosphere", 145],
  about: ["Illustrative image: garden seating idea", 125],
  food: ["Illustrative image: sample food presentation", 165],
  "gallery-1": ["Illustrative image: garden mood", 110],
  "gallery-2": ["Illustrative image: seating idea", 135],
  "gallery-3": ["Illustrative image: evening setting", 155],
  "gallery-4": ["Illustrative image: cafe details", 175],
  events: ["Illustrative image: event setting idea", 150],
  "qr-menu": ["Illustrative image: sample menu presentation", 140],
};

export default function CafeImage({ slot, className = "", priority = false }) {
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
  const [alt, angle] = DETAILS[slot] || ["Illustrative image: cafe sample visual", 145];
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ backgroundImage: `linear-gradient(${angle}deg, #123c2c 0%, #527b64 54%, #a6bba2 100%)` }}>
      <img src={CAFE_IMAGE_PLACEHOLDER} alt={alt} width={slot === "hero" ? 1600 : 1200} height={slot === "hero" ? 900 : 800} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-black/60 px-3 py-1.5 text-[0.62rem] font-medium text-white shadow-sm backdrop-blur-sm" lang={language}>
        {language === "bn" ? "নমুনা ছবি" : "Illustrative image"}
      </span>
    </div>
  );
}

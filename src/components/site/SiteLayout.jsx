import { useEffect } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { Outlet } from "@tanstack/react-router";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Preloader from "./Preloader";
import RainOverlay from "./RainOverlay";
import { applyLanguage } from "@/lib/i18n";

function readLanguage() {
  try {
    return window.localStorage.getItem("raindrop-language") === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

export default function SiteLayout() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    applyLanguage(readLanguage());
    const onLanguage = (event) => applyLanguage(event.detail);
    window.addEventListener("raindrop-language-change", onLanguage);

    // Observe route content insertion only. Watching characterData caused
    // unnecessary whole-page translation scans after every text mutation.
    const observer = new MutationObserver(() => applyLanguage(readLanguage()));
    observer.observe(document.body, { subtree: true, childList: true });

    return () => {
      window.removeEventListener("raindrop-language-change", onLanguage);
      observer.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background">
        {!prefersReducedMotion && <Preloader />}
        {!prefersReducedMotion && <RainOverlay />}
        <SiteHeader />
        <main className="relative z-10"><Outlet /></main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

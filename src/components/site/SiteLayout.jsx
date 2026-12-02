import { Outlet } from "@tanstack/react-router";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Preloader from "./Preloader";
import RainOverlay from "./RainOverlay";

export default function SiteLayout() {
  return (
    <div className="relative min-h-screen bg-background">
      <Preloader />
      <RainOverlay />
      <SiteHeader />
      <main className="relative z-10">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
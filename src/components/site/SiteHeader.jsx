import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { LayoutDashboard, Menu, Phone, X } from "lucide-react";
import { CAFE } from "./cafe";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Atmosphere", to: "/", hash: "atmosphere" },
  { label: "Visit", to: "/", hash: "visit" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-colors duration-500 ${
          scrolled
            ? "border-primary/20 bg-background/85 backdrop-blur-xl"
            : "border-transparent bg-gradient-to-b from-background/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          <Link to="/" className="flex items-baseline gap-2.5" onClick={() => setOpen(false)}>
            <span className="font-royal text-xl font-medium tracking-[0.16em] text-royal">RAINDROP</span>
            <span className="hidden text-[0.55rem] uppercase tracking-[0.34em] text-muted-foreground sm:block">
              {CAFE.descriptor}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                className="text-[0.66rem] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${CAFE.phones[0]}`}
              className="hidden items-center gap-2 text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary xl:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {CAFE.phoneDisplay[0]}
            </a>
            <Link
              to="/dashboard"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-primary/25 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary sm:flex"
              aria-label="Bookings dashboard"
            >
              <LayoutDashboard className="h-4 w-4" />
            </Link>
            <Link to="/" hash="reserve" className="btn-primary hidden h-11 px-6 sm:inline-flex">
              Reserve
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 text-foreground md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-px origin-left bg-gradient-to-r from-primary/40 via-primary to-accent/60"
        />
      </div>

      {open && (
        <div className="border-b border-primary/20 bg-background/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-5">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                onClick={() => setOpen(false)}
                className="font-display text-2xl"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/dashboard" onClick={() => setOpen(false)} className="font-display text-2xl">
              Bookings
            </Link>
            <Link to="/" hash="reserve" onClick={() => setOpen(false)} className="btn-primary mt-2 self-start">
              Reserve a table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
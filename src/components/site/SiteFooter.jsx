import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Phone } from "lucide-react";
import { CAFE } from "./cafe";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-primary/15 bg-gradient-to-b from-transparent to-card/40 py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-royal text-2xl tracking-[0.16em] text-royal">RAINDROP</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {CAFE.addressLine1}, {CAFE.addressLine2}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{CAFE.hours}</p>
            <p className="mt-6 font-display text-2xl italic text-primary/90">A garden table, kept for you.</p>
          </div>

          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Explore</p>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <Link to="/menu" className="transition-colors hover:text-primary">
                Full menu
              </Link>
              <Link to="/" hash="reserve" className="transition-colors hover:text-primary">
                Reserve a table
              </Link>
              <Link to="/dashboard" className="transition-colors hover:text-primary">
                Bookings dashboard
              </Link>
            </div>
          </div>

          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Contact</p>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a href={`tel:${CAFE.phones[0]}`} className="flex items-center gap-3 transition-colors hover:text-primary">
                <Phone className="h-4 w-4 text-primary" />
                {CAFE.phoneDisplay[0]}
              </a>
              <a
                href={CAFE.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-primary"
              >
                <Facebook className="h-4 w-4 text-primary" />
                Facebook
              </a>
              <a
                href={CAFE.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-primary"
              >
                <Instagram className="h-4 w-4 text-primary" />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="gold-line mt-14" />

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground/75">
            Unofficial concept proposal, prepared as a design study. Not affiliated with, endorsed by or
            approved by Raindrop Garden Cafe. Address, hours and phone numbers are taken from public
            listings; dishes shown are illustrative and no prices are published here.
          </p>
          <p className="text-[0.56rem] uppercase tracking-[0.26em] text-muted-foreground/70">
            © {new Date().getFullYear()} Concept preview
          </p>
        </div>
      </div>
    </footer>
  );
}
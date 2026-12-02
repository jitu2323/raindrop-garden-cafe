import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "@/components/site/TiltCard";
import { MENU_SAMPLE } from "@/components/site/menuData";
import { CAFE, IMAGES } from "@/components/site/cafe";

const CATEGORY_IMAGES = {
  platters: IMAGES.platter,
  burgers: IMAGES.burger,
  pasta: IMAGES.pasta,
  shakes: IMAGES.shake,
};

export const Route = createFileRoute("/_site/menu")({
  head: () => ({
    meta: [
      { title: "Menu · Raindrop Garden Cafe, Purbachal" },
      {
        name: "description",
        content:
          "A sample multi-cuisine menu for Raindrop Garden Cafe in Purbachal Sector 1, Dhaka: small plates, charcoal grill, rice and curry, sweets and sips.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState(MENU_SAMPLE[0].id);
  const category = MENU_SAMPLE.find((item) => item.id === active) ?? MENU_SAMPLE[0];

  return (
    <div className="pb-24 pt-32 md:pt-36">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="eyebrow">The Table</p>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="max-w-3xl font-display text-[clamp(2.6rem,6vw,4.8rem)] font-light leading-[0.96] tracking-tight">
            The full <span className="italic text-royal">menu</span>
          </h1>
          <div className="flex max-w-sm items-start gap-3 rounded-2xl border border-primary/15 bg-card/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <p>
              Illustrative dishes for this concept preview. The cafe sets its own final menu and prices,
              which are not published here.
            </p>
          </div>
        </div>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Four courses across the evening, served from noon until midnight. {CAFE.hoursShort} daily.
        </p>
      </section>

      <div className="sticky top-20 z-30 mt-12 border-y border-primary/15 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 md:px-10">
          {MENU_SAMPLE.map((item) => {
            const isActive = item.id === category.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-[0.62rem] uppercase tracking-[0.24em] transition-all duration-300 ${
                  isActive
                    ? "border-primary/70 bg-primary/15 text-primary"
                    : "border-transparent text-muted-foreground hover:border-primary/25 hover:text-foreground"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </div>

      <section className="mx-auto mt-14 max-w-7xl px-6 md:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 md:grid-cols-[0.82fr_1.18fr] md:gap-16"
          >
            <TiltCard intensity={7}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-primary/25 shadow-[0_50px_100px_-60px_hsl(var(--primary)/0.65)]">
                <Image
                  src={CATEGORY_IMAGES[category.id]}
                  alt={category.title}
                  className="block h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="font-display text-3xl">{category.title}</p>
                  <p className="mt-1 text-[0.58rem] uppercase tracking-[0.26em] text-muted-foreground">
                    {category.note}
                  </p>
                </div>
              </div>
            </TiltCard>

            <ul className="divide-y divide-primary/12">
              {category.items.map((item, index) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="flex gap-5 py-6 first:pt-0"
                >
                  <span className="font-royal text-[0.6rem] text-primary/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl leading-tight">{item.name}</h2>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="royal-panel mt-20 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="eyebrow">Hungry yet?</p>
            <h2 className="mt-4 font-display text-3xl font-light md:text-4xl">
              Keep a table for the <span className="italic text-primary">evening</span>.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/" hash="reserve" className="btn-primary">
              Reserve a table
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${CAFE.phones[0]}`} className="btn-ghost">
              Call {CAFE.phoneDisplay[0]}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
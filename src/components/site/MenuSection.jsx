import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Info } from "lucide-react";
import { MENU_SAMPLE } from "./menuData";

export default function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="royal-panel overflow-hidden">
          <div className="grid gap-10 p-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:p-14">
            <div>
              <p className="eyebrow">The Table</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.04] tracking-tight">
                Dishes guests have mentioned.
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                Explore publicly mentioned platters, soups, salads, mains and sides. This is a starting point for the cafe's approved menu, not a live availability list.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/menu" className="btn-primary">See dish references <ArrowUpRight className="h-4 w-4" /></Link>
                <Link to="/" hash="reserve" className="btn-ghost">Request a table</Link>
              </div>
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/15 bg-background/40 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <p>Dish names are drawn from public cafe posts and diner references. Current availability, ingredients, allergens and prices must be confirmed by the cafe.</p>
              </div>
            </div>
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {MENU_SAMPLE.map((category, index) => (
                <motion.div key={category.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="border-b border-primary/20 pb-3">
                    <h3 className="font-display text-xl">{category.title}</h3>
                    <p className="mt-1 text-[0.56rem] uppercase tracking-[0.26em] text-muted-foreground">{category.note}</p>
                  </div>
                  <ul className="mt-4 space-y-4">
                    {category.items.slice(0, 4).map((item) => (
                      <li key={item.name}>
                        <p className="text-sm text-foreground">{item.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "./TiltCard";
import { IMAGES } from "./cafe";

const PLATES = [
  { image: IMAGES.pasta, tag: "Soup", name: "Cream of Mushroom Soup", body: "Mentioned in public diner reviews. Image shown is illustrative, not an actual cafe dish photo." },
  { image: IMAGES.burger, tag: "Main", name: "Fish & Chips", body: "Mentioned in public diner reviews. Confirm current availability and preparation with the cafe." },
  { image: IMAGES.platter, tag: "Salad", name: "Chicken Cashew Nut Salad", body: "Mentioned in public cafe posts and diner reviews. Image shown is illustrative." },
];

export default function SignatureSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Diner mentions</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
              A few dishes guests have talked about.
            </h2>
          </div>
          <Link to="/menu" className="group inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.28em] text-primary">
            Explore dish references <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLATES.map((plate, index) => (
            <motion.div key={plate.name} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}>
              <TiltCard intensity={10} className="h-full">
                <article className="royal-panel h-full overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={plate.image} alt={`Illustrative concept image for ${plate.name}, not an actual cafe photo`} className="block h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    <span className="absolute left-4 top-4 chip">{plate.tag}</span>
                    <span className="absolute bottom-3 left-4 text-[0.52rem] uppercase tracking-[0.2em] text-white/80">Illustrative image</span>
                  </div>
                  <div className="p-6"><h3 className="font-display text-2xl">{plate.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plate.body}</p></div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

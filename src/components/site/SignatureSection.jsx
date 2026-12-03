import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "./TiltCard";
import { IMAGES } from "./cafe";

export default function SignatureSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="eyebrow">From the cafe</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
              A real table at Raindrop.
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground">
              This publicly listed photograph shows food served at the cafe. Dish references elsewhere on this site are based on public mentions, not a confirmed current menu.
            </p>
            <Link to="/menu" className="group mt-8 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.28em] text-primary">
              Explore dish references <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard intensity={8} className="h-full">
              <figure className="royal-panel relative overflow-hidden p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.2rem]">
                  <Image src={IMAGES.food} alt="Publicly listed photograph of food served at Raindrop Garden Cafe" className="block h-full w-full" />
                </div>
                <figcaption className="px-4 py-4 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                  Public cafe listing photo · Permission for commercial reuse pending
                </figcaption>
              </figure>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

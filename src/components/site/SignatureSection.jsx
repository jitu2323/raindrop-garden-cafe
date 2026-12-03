import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import CafeImage from "./CafeImage";
import TiltCard from "./TiltCard";

export default function SignatureSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-[0.78fr_1.22fr] md:items-center md:gap-10">
          <div className="md:py-8">
            <p className="eyebrow">From the cafe</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">Food and atmosphere</h2>
            <p className="mt-6 max-w-xl text-muted-foreground">Discover the cafe's garden setting, food and welcoming atmosphere.</p>
            <Link to="/menu" className="group mt-8 inline-flex min-h-11 items-center gap-2 text-[0.68rem] uppercase tracking-[0.28em] text-primary">
              Explore menu <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <motion.div initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <TiltCard intensity={8} className="h-full">
              <figure className="royal-panel relative overflow-hidden p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.2rem]">
                  {/* Replace with owner-approved photo. */}
                  <CafeImage slot="food" className="block h-full w-full" />
                </div>
              </figure>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

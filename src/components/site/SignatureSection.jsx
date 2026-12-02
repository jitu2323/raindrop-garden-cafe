import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "./TiltCard";
import { IMAGES } from "./cafe";

const PLATES = [
  {
    image: IMAGES.burger,
    tag: "Burgers",
    name: "Classic Chicken Burger",
    body: "Grilled chicken patty, cheese, lettuce and house sauce, with hand-cut fries.",
  },
  {
    image: IMAGES.pasta,
    tag: "Pasta & mains",
    name: "Creamy Chicken Alfredo",
    body: "Fettuccine in parmesan cream with grilled chicken and cracked pepper.",
  },
  {
    image: IMAGES.shake,
    tag: "Shakes & coffee",
    name: "Chocolate Milkshake",
    body: "Thick chocolate shake, whipped cream, chocolate drizzle. Best at night.",
  },
];

export default function SignatureSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Signature plates</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
              Three things people order again.
            </h2>
          </div>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.28em] text-primary"
          >
            Full menu
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLATES.map((plate, index) => (
            <motion.div
              key={plate.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard intensity={10} className="h-full">
                <article className="royal-panel h-full overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={plate.image} alt={plate.name} className="block h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    <span className="absolute left-4 top-4 chip">{plate.tag}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl">{plate.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plate.body}</p>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
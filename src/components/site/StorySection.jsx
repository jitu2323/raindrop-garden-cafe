import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import TiltCard from "./TiltCard";
import { IMAGES } from "./cafe";

const NOTES = [
  {
    number: "01",
    title: "Garden courtyard",
    body: "Outdoor seating arranged around trees, warm lights and rustic wooden furniture.",
  },
  {
    number: "02",
    title: "Evenings outdoors",
    body: "The publicly listed cafe photograph shows the garden seating illuminated after dark.",
  },
  {
    number: "03",
    title: "Open till midnight",
    body: "The cafe's public listings state daily hours from noon to midnight; confirm before visiting.",
  },
];

export default function StorySection() {
  return (
    <section id="garden" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-[1.02fr_1fr] md:items-center md:gap-20 md:px-10">
        <TiltCard intensity={6} className="relative">
          <div className="overflow-hidden rounded-[1.75rem] border border-primary/25 shadow-[0_50px_100px_-60px_hsl(var(--primary)/0.6)]">
            <Image
              src={IMAGES.garden}
              alt="Publicly listed photograph of Raindrop Garden Cafe's outdoor garden seating at night"
              className="block h-full w-full"
            />
          </div>
          <div className="royal-panel absolute -bottom-7 left-6 px-6 py-5 md:left-10">
            <p className="font-display text-2xl">Sector 1</p>
            <p className="mt-1 text-[0.56rem] uppercase tracking-[0.3em] text-muted-foreground">
              Purbachal · Dhaka
            </p>
          </div>
        </TiltCard>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">The Garden</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
              An open-air garden setting in Purbachal.
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-muted-foreground">
              Raindrop Garden Cafe is in Purbachal Sector 1, near the cricket stadium. Its public listing photographs show outdoor garden seating, wooden furniture and warm lighting after dark.
            </p>
          </motion.div>

          <div className="mt-11 space-y-6">
            {NOTES.map((note, index) => (
              <motion.div
                key={note.title}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-5 border-t border-primary/15 pt-5"
              >
                <span className="font-royal text-xs text-primary/70">{note.number}</span>
                <div>
                  <h3 className="font-display text-xl">{note.title}</h3>
                  <p className="mt-1.5 text-muted-foreground">{note.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

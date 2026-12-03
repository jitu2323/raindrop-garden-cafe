import { motion } from "framer-motion";
import CafeImage from "./CafeImage";
import TiltCard from "./TiltCard";

const SHOTS = [
  { slot: "gallery-1", caption: "Garden mood" },
  { slot: "gallery-2", caption: "Seating idea" },
  { slot: "gallery-3", caption: "Evening setting" },
  { slot: "gallery-4", caption: "Cafe details" },
];

export default function GallerySection() {
  return (
    <section id="atmosphere" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="eyebrow">Gallery</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">Gallery (sample images)</h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">Real photos will be added after the cafe supplies approved images.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SHOTS.map((shot, index) => (
            <motion.div key={shot.slot} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }} className="aspect-[4/3] min-w-0">
              <TiltCard intensity={8} className="h-full">
                <figure className="group relative h-full overflow-hidden rounded-[1.5rem] border border-primary/20">
                  {/* Replace with owner-approved photo. */}
                  <CafeImage slot={shot.slot} className="block h-full w-full transition-transform duration-1000 ease-out group-hover:scale-[1.04]" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 pt-12">
                    <p className="font-display text-xl leading-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">{shot.caption}</p>
                  </figcaption>
                </figure>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

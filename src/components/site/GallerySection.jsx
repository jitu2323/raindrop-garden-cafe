import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import TiltCard from "./TiltCard";
import { IMAGES } from "./cafe";

const SHOTS = [
  {
    src: IMAGES.garden,
    alt: "Publicly listed photograph of Raindrop Garden Cafe's outdoor garden seating at night",
    caption: "The garden after dark",
    meta: "Cafe listing photograph",
  },
  {
    src: IMAGES.interior,
    alt: "Publicly listed photograph of Raindrop Garden Cafe's indoor seating area",
    caption: "Indoor seating",
    meta: "Cafe listing photograph",
  },
  {
    src: IMAGES.banquet,
    alt: "Publicly listed photograph of Raindrop Garden Cafe's covered dining and event seating setup",
    caption: "Covered dining and events",
    meta: "Cafe listing photograph",
  },
  {
    src: IMAGES.food,
    alt: "Publicly listed photograph of a meal served at Raindrop Garden Cafe",
    caption: "A table at Raindrop",
    meta: "Cafe listing photograph",
  },
];

export default function GallerySection() {
  return (
    <section id="atmosphere" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="eyebrow">Cafe photographs</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
            A look at Raindrop Garden Cafe.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Photographs found on a public business listing for the cafe. Image ownership and permission for commercial website use should be confirmed with the cafe.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SHOTS.map((shot, index) => (
            <motion.div
              key={shot.caption}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[4/3]"
            >
              <TiltCard intensity={8} className="h-full">
                <figure className="group relative h-full overflow-hidden rounded-[1.5rem] border border-primary/20">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    className="block h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-display text-xl">{shot.caption}</p>
                    <p className="mt-1 text-[0.58rem] uppercase tracking-[0.26em] text-muted-foreground">
                      {shot.meta}
                    </p>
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

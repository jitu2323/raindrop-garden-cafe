import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "./TiltCard";
import { CAFE, IMAGES } from "./cafe";

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
};

const stage = {
  hidden: {},
  show: { transition: { delayChildren: 0.9, staggerChildren: 0.13 } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.24]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 md:pb-24"
    >
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-20">
        <Image
          src={IMAGES.hero}
          alt="Raindrop Garden Cafe at night: wooden tables under fairy lights around a lit water fountain"
          className="block h-full w-full"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/85 via-background/55 to-background" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_18%_18%,hsl(var(--primary)/0.18),transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_88%_76%,hsl(var(--neon)/0.18),transparent_65%)]" />

      <motion.div
        style={{ y: contentY }}
        className="mx-auto grid w-full max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
      >
        <motion.div initial="hidden" animate="show" variants={stage}>
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary/60" />
            <span className="eyebrow">{CAFE.area}</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-7 font-display text-[clamp(2.9rem,7.4vw,6rem)] font-light leading-[0.92] tracking-tight"
          >
            A garden table
            <br />
            <span className="italic text-royal">under the open sky.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Rustic wooden tables in a garden courtyard, a water fountain in the middle, fairy lights in
            the trees that turn neon after dark. On the 300ft road in Purbachal, noon to midnight.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-4">
            <span className="chip">
              <Star className="h-3 w-3 fill-current" />
              {CAFE.rating} on Google
            </span>
            <span className="text-xs text-muted-foreground">
              {CAFE.reviews} reviews · diners say come after dark
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/menu" className="btn-primary">
              Explore the menu
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/" hash="reserve" className="btn-ghost">
              Reserve a table
            </Link>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-14 grid max-w-xl gap-x-10 gap-y-6 border-t border-primary/15 pt-7 sm:grid-cols-3"
          >
            <div>
              <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Hours</dt>
              <dd className="mt-2 text-sm text-foreground">{CAFE.hoursShort}</dd>
            </div>
            <div>
              <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Kitchen</dt>
              <dd className="mt-2 text-sm text-foreground">Burgers · pasta · platters</dd>
            </div>
            <div>
              <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Seating</dt>
              <dd className="mt-2 text-sm text-foreground">Garden &amp; rustic interior</dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="animate-float-slow lg:justify-self-end"
        >
          <TiltCard intensity={7} className="w-full max-w-md">
            <div className="royal-panel overflow-hidden p-8">
              <div className="flex items-center justify-between">
                <span className="chip">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-glow" />
                  Open now
                </span>
                <span className="font-royal text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
                  Tonight
                </span>
              </div>

              <h2 className="mt-7 font-display text-3xl font-light leading-tight">
                Dinner by the <span className="italic text-primary">fountain</span>
              </h2>
              <div className="gold-line my-6" />

              <div className="space-y-5 text-sm">
                <p className="flex items-start gap-3 text-muted-foreground">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {CAFE.hours}
                </p>
                <p className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {CAFE.addressLine1}, {CAFE.addressLine2}
                </p>
                <a
                  href={`tel:${CAFE.phones[0]}`}
                  className="flex items-start gap-3 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {CAFE.phoneDisplay[0]}
                </a>
              </div>

              <Link to="/" hash="reserve" className="btn-primary mt-8 w-full">
                Request a table
              </Link>
            </div>
          </TiltCard>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-7 hidden justify-center md:flex">
        <span className="flex flex-col items-center gap-3 text-[0.55rem] uppercase tracking-[0.4em] text-muted-foreground">
          Scroll
          <span className="h-12 w-px bg-gradient-to-b from-primary/70 to-transparent" />
        </span>
      </div>
    </section>
  );
}
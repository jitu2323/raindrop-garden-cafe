import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, MapPin, Phone, MessageCircle, CalendarDays } from "lucide-react";
import CafeImage, { SampleImageLabel } from "./CafeImage";
import TiltCard from "./TiltCard";
import { CAFE } from "./cafe";

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "13%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.13]);

  return (
    <section id="top" ref={sectionRef} className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 md:pb-24">
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-20">
        {/* Replace with owner-approved photo. */}
        <CafeImage slot="hero" priority showLabel={false} className="block h-full w-full" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,12,10,.82)_0%,rgba(5,12,10,.55)_45%,rgba(5,12,10,.15)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(0deg,rgba(5,12,10,.72)_0%,rgba(5,12,10,0)_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_18%_18%,hsl(var(--primary)/0.12),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#F2D58A]" />
            <span className="eyebrow text-[#F2D58A] [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">{CAFE.area}</span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="mt-7 font-display text-[clamp(2.9rem,7.4vw,6rem)] font-light leading-[0.92] tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]">
            A garden table<br />
            <span className="italic text-[#F2D58A] [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">under the open sky.</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="relative isolate mt-8 rounded-2xl border border-white/10 bg-[rgba(5,12,10,0.52)] px-4 py-4 shadow-[0_12px_42px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:px-5 sm:py-5"
          >
            <div className="pointer-events-none absolute -inset-x-5 -inset-y-3 -z-10 rounded-[1.6rem] bg-gradient-to-r from-black/75 via-black/55 to-black/10 blur-xl" />
            <p className="max-w-xl text-lg leading-relaxed text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]">
              Garden-side conversations, warm evening lights and a table waiting for your people at Raindrop Garden Cafe, Purbachal.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="chip border-[#F2D58A]/50 bg-[rgba(5,12,10,0.88)] text-[#F2D58A]"><Clock className="h-3 w-3" />Hours · please confirm: {CAFE.hoursShort}</span>
              <span className="chip border-[#F2D58A]/50 bg-[rgba(5,12,10,0.88)] text-[#F2D58A]"><MapPin className="h-3 w-3" />Purbachal, Dhaka</span>
              <span className="chip border-[#F2D58A]/50 bg-[rgba(5,12,10,0.88)] text-[#F2D58A]">Garden dining</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/" hash="reserve" className="btn-primary">Reserve a table <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/menu" className="btn-ghost border-white/35 bg-[rgba(5,12,10,0.82)] text-white">Explore menu</Link>
              <a
                href={"https://wa.me/" + CAFE.whatsapp + "?text=" + encodeURIComponent("Hello, I would like to know more about Raindrop Garden Cafe.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 px-2 text-sm text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.9)] hover:text-[#F2D58A]"
              >
                <MessageCircle className="h-4 w-4" />WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-14 grid max-w-xl gap-x-10 gap-y-6 border-t border-white/25 pt-7 sm:grid-cols-3">
            <div><dt className="text-[0.58rem] uppercase tracking-[0.3em] text-[#F2D58A]">Setting</dt><dd className="mt-2 text-sm text-white">Garden courtyard</dd></div>
            <div><dt className="text-[0.58rem] uppercase tracking-[0.3em] text-[#F2D58A]">Dining</dt><dd className="mt-2 text-sm text-white">Soups · platters · mains</dd></div>
            <div><dt className="text-[0.58rem] uppercase tracking-[0.3em] text-[#F2D58A]">Hours · please confirm</dt><dd className="mt-2 text-sm text-white">{CAFE.hoursShort}</dd></div>
          </motion.dl>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 1 }} className="animate-float-slow lg:justify-self-end">
          <TiltCard intensity={6} className="w-full max-w-md">
            <div className="royal-panel overflow-hidden p-8 md:p-9">
              <div className="flex items-center justify-between"><span className="chip">A place to unwind</span><span className="font-royal text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">Purbachal</span></div>
              <h2 className="mt-7 font-display text-3xl font-light leading-tight">Make tonight a little more <span className="italic text-primary">special.</span></h2>
              <div className="gold-line my-6" />
              <div className="space-y-5 text-sm">
                <p className="flex items-start gap-3 text-muted-foreground"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span><span className="block text-[0.58rem] uppercase tracking-wider text-primary">Hours · please confirm</span>{CAFE.hours}</span></p>
                <p className="flex items-start gap-3 text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span><span className="block text-[0.58rem] uppercase tracking-wider text-primary">Sample address · confirm with cafe</span><span>{CAFE.addressLine1}</span>, <span>{CAFE.addressLine2}</span></span></p>
                <a href={"tel:" + CAFE.phones[0]} className="flex items-start gap-3 text-muted-foreground hover:text-primary"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{CAFE.phoneDisplay[0]}</a>
              </div>
              <Link to="/" hash="reserve" className="btn-primary mt-8 w-full"><CalendarDays className="h-4 w-4" />Request a table</Link>
              <p className="mt-4 text-center text-[0.65rem] text-muted-foreground">Requests are confirmed by the cafe team.</p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
      <SampleImageLabel position="bottom-right" />
      <div className="absolute inset-x-0 bottom-7 z-10 hidden justify-center md:flex">
        <span className="flex flex-col items-center gap-3 text-[0.55rem] uppercase tracking-[0.4em] text-white/90">Scroll<span className="h-12 w-px bg-gradient-to-b from-[#F2D58A]/80 to-transparent" /></span>
      </div>
    </section>
  );
}
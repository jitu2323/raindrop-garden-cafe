import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CAFE } from "./cafe";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Storage can be unavailable in privacy-restricted browser contexts.
    // Never let a storage exception prevent the loader from being dismissed.
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("raindrop-intro") === "1";
      window.sessionStorage.setItem("raindrop-intro", "1");
    } catch {
      seen = false;
    }

    let reduced = false;
    try {
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduced = false;
    }

    const delay = reduced ? 150 : seen ? 700 : 2200;
    const timer = window.setTimeout(() => setHidden(true), delay);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        @keyframes raindrop-preloader-failsafe {
          0%, 82% { opacity: 1; visibility: visible; pointer-events: auto; }
          100% { opacity: 0; visibility: hidden; pointer-events: none; }
        }
        .raindrop-preloader-failsafe {
          animation: raindrop-preloader-failsafe 4s ease forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .raindrop-preloader-failsafe {
            animation-duration: 1s;
          }
        }
      `}</style>
      <AnimatePresence>
        {!hidden && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(14px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="raindrop-preloader-failsafe fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background"
          >
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[110px]" />
              <div className="absolute left-[18%] top-[22%] h-40 w-40 rounded-full bg-accent/20 blur-[80px] animate-glow" />
              <div className="absolute right-[16%] bottom-[20%] h-52 w-52 rounded-full bg-primary/20 blur-[90px] animate-glow" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-32 w-32 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full border border-primary/25" />
              <span className="absolute inset-0 rounded-full border-t border-primary animate-spin-slow" />
              <span className="absolute inset-4 rounded-full border border-accent/20" />
              <span className="font-royal text-5xl text-royal">R</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-9 font-royal text-sm uppercase tracking-[0.5em] text-foreground/90"
            >
              Raindrop
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-3 text-[0.6rem] uppercase tracking-[0.4em] text-muted-foreground"
            >
              Garden Cafe · {CAFE.area}
            </motion.p>

            <div className="mt-10 h-px w-48 overflow-hidden bg-primary/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.9, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-primary to-transparent"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

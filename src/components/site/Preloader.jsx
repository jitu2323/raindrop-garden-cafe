import { CAFE } from "./cafe";

export default function Preloader() {
  return (
    <>
      <style>{`
        @keyframes raindrop-intro-dismiss {
          0%, 72% { opacity: 1; visibility: visible; pointer-events: auto; }
          100% { opacity: 0; visibility: hidden; pointer-events: none; }
        }
        .raindrop-intro-overlay {
          animation: raindrop-intro-dismiss 3.2s ease 0.4s forwards;
          will-change: opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .raindrop-intro-overlay {
            animation-duration: 0.8s;
            animation-delay: 0.1s;
          }
        }
      `}</style>
      <div
        aria-hidden="true"
        className="raindrop-intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[110px]" />
          <div className="absolute left-[18%] top-[22%] h-40 w-40 rounded-full bg-accent/20 blur-[80px] animate-glow" />
          <div className="absolute right-[16%] bottom-[20%] h-52 w-52 rounded-full bg-primary/20 blur-[90px] animate-glow" />
        </div>
        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-primary/25" />
          <span className="absolute inset-0 rounded-full border-t border-primary animate-spin-slow" />
          <span className="absolute inset-4 rounded-full border border-accent/20" />
          <span className="font-royal text-5xl text-royal">R</span>
        </div>
        <p className="mt-9 font-royal text-sm uppercase tracking-[0.5em] text-foreground/90">Raindrop</p>
        <p className="mt-3 text-[0.6rem] uppercase tracking-[0.4em] text-muted-foreground">
          Garden Cafe · {CAFE.area}
        </p>
        <div className="mt-10 h-px w-48 overflow-hidden bg-primary/15">
          <div className="h-full w-full animate-pulse bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>
    </>
  );
}

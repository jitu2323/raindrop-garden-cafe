import ReserveForm from "./ReserveForm";
import { CAFE } from "./cafe";

export default function ReserveSection() {
  return (
    <section id="reserve" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.9fr_1fr] md:gap-20 md:px-10">
        <div>
          <p className="eyebrow">Reserve</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
            Keep a table for the evening.
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
            Share your preferred date, time and group size. The cafe team will contact you to confirm availability and any special arrangements.
          </p>

          <div className="mt-10 space-y-3 text-sm text-muted-foreground">
            <p><span className="text-primary">Hours · please confirm: </span>{CAFE.hours}</p>
            <p>
              Prefer to talk?{" "}
              <a
                href={`tel:${CAFE.phones[0]}`}
                className="text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary"
              >
                {CAFE.phoneDisplay[0]}
              </a>{" "}
              or{" "}
              <a
                href={`tel:${CAFE.phones[1]}`}
                className="text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary"
              >
                <span className="ml-1 text-xs text-primary">Secondary phone · please confirm</span> {CAFE.phoneDisplay[1]}
              </a>
            </p>
          </div>
        </div>

        <ReserveForm />
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Phone, Star } from "lucide-react";
import { CAFE } from "./cafe";

export default function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-10">
        <div>
          <p className="eyebrow">Visit</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">
            Find the garden in Purbachal.
          </h2>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="chip">
              <Star className="h-3 w-3 fill-current" />
              {CAFE.rating} on Google
            </span>
            <span className="text-xs text-muted-foreground">{CAFE.reviews} reviews</span>
          </div>

          <dl className="mt-11 space-y-8">
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </span>
              <div>
                <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Address</dt>
                <dd className="mt-2 text-lg leading-relaxed">
                  {CAFE.addressLine1}
                  <br />
                  {CAFE.addressLine2}
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">{CAFE.landmark}</dd>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <Clock className="h-4 w-4 text-primary" />
              </span>
              <div>
                <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Hours</dt>
                <dd className="mt-2 text-lg">{CAFE.hours}</dd>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <Phone className="h-4 w-4 text-primary" />
              </span>
              <div>
                <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Call</dt>
                <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-lg">
                  {CAFE.phones.map((phone, index) => (
                    <a key={phone} href={`tel:${phone}`} className="transition-colors hover:text-primary">
                      {CAFE.phoneDisplay[index]}
                    </a>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-11 flex flex-wrap gap-3">
            <a href={CAFE.maps} target="_blank" rel="noreferrer" className="btn-primary">
              Open in maps
              <Navigation className="h-3.5 w-3.5" />
            </a>
            <a href={CAFE.facebook} target="_blank" rel="noreferrer" className="btn-ghost">
              Facebook page
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="royal-panel relative flex min-h-[24rem] flex-col justify-between overflow-hidden p-8 md:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
              backgroundSize: "58px 58px",
            }}
          />
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-neon/20 blur-[80px]" />

          <div className="relative">
            <p className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">On the map</p>
            <p className="mt-4 font-display text-3xl leading-tight">
              Road 402, Sector 1
              <br />
              <span className="italic text-royal">Purbachal, Dhaka</span>
            </p>
          </div>

          <div className="relative mt-10 space-y-3 text-sm text-muted-foreground">
            {CAFE.amenities.map((line) => (
              <p key={line} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {line}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
const ITEMS = [
  "Garden courtyard",
  "Outdoor seating",
  "Warm evening lights",
  "Private event enquiries",
  "Purbachal Sector 1",
  "Open daily until midnight",
];

export default function Marquee() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-primary/15 bg-gradient-to-r from-background via-card/70 to-background py-5">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-8 px-8 text-[0.66rem] uppercase tracking-[0.34em] text-primary/75"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
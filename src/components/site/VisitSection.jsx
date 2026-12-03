import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Phone, MessageCircle } from "lucide-react";
import { CAFE } from "./cafe";

export default function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-10">
        <div>
          <p className="eyebrow">Visit</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.04] tracking-tight">Find your way to the garden.</h2>
          <p className="mt-6 max-w-lg text-muted-foreground">Plan your visit, call ahead or send the cafe a message before you arrive.</p>
          <dl className="mt-11 space-y-8">
            <div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10"><MapPin className="h-4 w-4 text-primary" /></span><div><dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Address</dt><dd className="mt-2 text-lg leading-relaxed">{CAFE.addressLine1}<br />{CAFE.addressLine2}</dd><dd className="mt-1 text-sm text-muted-foreground">{CAFE.landmark}</dd></div></div>
            <div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10"><Clock className="h-4 w-4 text-primary" /></span><div><dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Listed hours · confirm before visiting</dt><dd className="mt-2 text-lg">{CAFE.hours}</dd></div></div>
            <div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10"><Phone className="h-4 w-4 text-primary" /></span><div><dt className="text-[0.58rem] uppercase tracking-[0.3em] text-muted-foreground">Call</dt><dd className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-lg">{CAFE.phones.map((phone, index) => <a key={phone} href={`tel:${phone}`} className="hover:text-primary">{CAFE.phoneDisplay[index]}</a>)}</dd></div></div>
          </dl>
          <div className="mt-11 flex flex-wrap gap-3">
            <a href={CAFE.maps} target="_blank" rel="noreferrer" className="btn-primary">Get directions <Navigation className="h-3.5 w-3.5" /></a>
            <a href={`https://wa.me/${CAFE.whatsapp}`} target="_blank" rel="noreferrer" className="btn-ghost"><MessageCircle className="h-4 w-4" /> Message us</a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="royal-panel min-h-[25rem] overflow-hidden p-2">
          <iframe title="Map showing Raindrop Garden Cafe search location in Purbachal" src="https://www.google.com/maps?q=Raindrop+Garden+Cafe+Purbachal+Sector+1+Dhaka&output=embed" className="h-full min-h-[25rem] w-full rounded-[1.25rem] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </motion.div>
      </div>
    </section>
  );
}

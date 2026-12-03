import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info, Search, QrCode, Printer } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "@/components/site/TiltCard";
import { MENU_SAMPLE } from "@/components/site/menuData";
import { CAFE, IMAGES } from "@/components/site/cafe";

const CATEGORY_IMAGES = { platters: IMAGES.platter, soups: IMAGES.pasta, mains: IMAGES.burger, sides: IMAGES.platter };
export const Route = createFileRoute("/_site/menu")({
  head: () => ({ meta: [{ title: "Menu references · Raindrop Garden Cafe, Purbachal" }, { name: "description", content: "Explore dishes publicly mentioned in Raindrop Garden Cafe posts and diner references. Confirm the current menu with the cafe." }] }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState(MENU_SAMPLE[0].id);
  const [search, setSearch] = useState("");
  const [menuUrl, setMenuUrl] = useState("");
  const category = MENU_SAMPLE.find((item) => item.id === active) ?? MENU_SAMPLE[0];
  const filtered = useMemo(() => category.items.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase())), [category, search]);
  useEffect(() => { setMenuUrl(`${window.location.origin}/qr-menu`); }, []);

  return (
    <div className="pb-24 pt-32 md:pt-36">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="eyebrow">The Table</p>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="max-w-3xl font-display text-[clamp(2.6rem,6vw,4.8rem)] font-light leading-[0.96] tracking-tight">Dishes people have <span className="italic text-royal">mentioned.</span></h1>
          <div className="flex max-w-sm items-start gap-3 rounded-2xl border border-primary/15 bg-card/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /><p>These dishes appear in public cafe posts or diner references. This is not an owner-approved current menu. Availability, exact names, ingredients, allergens and prices must be confirmed by the cafe.</p></div>
        </div>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">A useful starting point for exploring the food people have mentioned at Raindrop Garden Cafe.</p>
      </section>

      <div className="sticky top-20 z-30 mt-12 border-y border-primary/15 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 md:px-10">{MENU_SAMPLE.map((item) => <button key={item.id} type="button" onClick={() => setActive(item.id)} className={`shrink-0 rounded-full border px-5 py-2.5 text-[0.62rem] uppercase tracking-[0.2em] transition-all ${item.id === category.id ? "border-primary/70 bg-primary/15 text-primary" : "border-transparent text-muted-foreground hover:border-primary/25 hover:text-foreground"}`}>{item.title}</button>)}</div>
      </div>

      <section className="mx-auto mt-12 max-w-7xl px-6 md:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="eyebrow">{category.note}</p><h2 className="mt-3 font-display text-3xl">{category.title}</h2></div>
          <label className="relative block w-full sm:max-w-xs"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search this category" className="field pl-11" /></label>
        </div>
        <AnimatePresence mode="wait"><motion.div key={category.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="grid gap-9 md:grid-cols-[0.82fr_1.18fr] md:gap-14">
          <TiltCard intensity={6}><div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-primary/25"><Image src={CATEGORY_IMAGES[category.id]} alt={`Illustrative food concept for ${category.title}`} className="block h-full w-full" /><div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" /><div className="absolute inset-x-0 bottom-0 p-7"><p className="font-display text-3xl">{category.title}</p><p className="mt-1 text-[0.58rem] uppercase tracking-[0.26em] text-muted-foreground">Illustrative food imagery · not cafe photography</p></div></div></TiltCard>
          <div className="divide-y divide-primary/12">{filtered.length ? filtered.map((item, index) => <motion.article key={item.name} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }} className="py-6 first:pt-0"><div className="flex items-start justify-between gap-4"><div><h3 className="font-display text-2xl leading-tight">{item.name}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{item.description}</p></div><span className="font-royal text-xs text-primary/70">{String(index + 1).padStart(2, "0")}</span></div></motion.article>) : <p className="py-10 text-muted-foreground">No dishes match that search.</p>}</div>
        </motion.div></AnimatePresence>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-6 md:px-10">
        <div className="royal-panel grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div><p className="eyebrow">Scan · Browse · Enjoy</p><h2 className="mt-4 font-display text-3xl">Take the menu to every table.</h2><p className="mt-2 max-w-xl text-sm text-muted-foreground">A QR-ready digital page. Print the QR code after the cafe approves the menu and the final website domain is connected.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/qr-menu" className="btn-primary"><QrCode className="h-4 w-4" /> Open QR menu</Link><Link to="/" hash="reserve" className="btn-ghost">Reserve a table <ArrowUpRight className="h-4 w-4" /></Link></div></div>
          <div className="hidden rounded-2xl border border-primary/20 bg-white p-3 sm:block">{menuUrl && <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(menuUrl)}`} alt="QR code for the digital menu" className="h-36 w-36" />}<p className="mt-2 text-center text-[0.55rem] uppercase tracking-widest text-slate-700">Digital menu</p><button type="button" onClick={() => window.print()} className="mt-2 flex w-full items-center justify-center gap-1 text-xs text-slate-700 print:hidden"><Printer className="h-3 w-3" /> Print page</button></div>
        </div>
      </section>
      <p className="mx-auto mt-8 max-w-7xl px-6 text-xs text-muted-foreground md:px-10">No prices are shown because current official prices could not be verified. Confirm the current menu directly with the cafe.</p>
    </div>
  );
}

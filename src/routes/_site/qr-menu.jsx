import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Phone } from "lucide-react";
import { MENU_SAMPLE } from "@/components/site/menuData";
import { CAFE } from "@/components/site/cafe";

export const Route = createFileRoute("/_site/qr-menu")({
  head: () => ({ meta: [{ title: "Digital Menu Preview · Raindrop Garden Cafe" }, { name: "description", content: "A QR-ready menu preview for Raindrop Garden Cafe. The current menu and prices require owner approval." }] }),
  component: QRMenuPage,
});

function QRMenuPage() {
  const [table, setTable] = useState("");
  useEffect(() => { const value = new URLSearchParams(window.location.search).get("table"); if (value) setTable(value.slice(0, 24)); }, []);
  return <main className="min-h-screen px-5 pb-20 pt-28">
    <div className="mx-auto max-w-4xl">
      <Link to="/menu" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Full menu preview</Link>
      <header className="mt-8 text-center"><p className="eyebrow">Raindrop Garden Cafe</p><h1 className="mt-4 font-display text-5xl">The <span className="italic text-royal">digital menu.</span></h1><p className="mt-3 text-sm text-muted-foreground">{table ? `Welcome · ${table}` : "Menu preview · owner approval pending"}</p></header>
      <div className="mt-6 rounded-2xl border border-primary/20 bg-card/50 p-4 text-center text-sm text-muted-foreground">Menu preview only. Dish availability, exact names, ingredients, allergens and prices must be approved by the cafe before this QR menu is used by guests.</div>
      <div className="mt-8 space-y-5">{MENU_SAMPLE.map((category) => <section key={category.id} className="royal-panel p-6 md:p-8"><div className="flex items-end justify-between gap-4 border-b border-primary/20 pb-4"><div><p className="eyebrow">{category.note}</p><h2 className="mt-2 font-display text-2xl">{category.title}</h2></div><span className="font-royal text-xs text-primary">{category.items.length} items</span></div><div className="mt-5 grid gap-5 sm:grid-cols-2">{category.items.map((item) => <article key={item.name}><h3 className="font-display text-xl">{item.name}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p></article>)}</div></section>)}</div>
      <div className="mt-8 rounded-2xl border border-primary/15 bg-card/50 p-5 text-center"><p className="text-sm text-muted-foreground">Prices are intentionally omitted until the cafe supplies its approved current menu.</p><div className="mt-5 flex flex-wrap justify-center gap-3"><Link to="/" hash="reserve" className="btn-primary"><CalendarDays className="h-4 w-4" /> Request a table</Link><a href={`tel:${CAFE.phones[0]}`} className="btn-ghost"><Phone className="h-4 w-4" /> Call the cafe</a></div></div>
    </div>
  </main>;
}

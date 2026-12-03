import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Check, Loader2, MessageCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { CAFE } from "@/components/site/cafe";

export const Route = createFileRoute("/_site/events")({
  head: () => ({ meta: [{ title: "Private Events · Raindrop Garden Cafe" }, { name: "description", content: "Enquire about birthdays, anniversaries and group dining at Raindrop Garden Cafe." }] }),
  component: EventsPage,
});

function localDateValue() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function EventsPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", guests: "10", occasion: "Birthday", details: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => { setToday(localDateValue()); }, []);
  const update = (key) => (event) => setForm((old) => ({ ...old, [key]: event.target.value }));
  const message = `Private event enquiry — ${form.occasion}\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nGuests: ${form.guests === "60" ? "60+" : form.guests}\nEmail: ${form.email}\nDetails: ${form.details}`;
  const whatsapp = `https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(message)}`;
  async function submit(event) {
    event.preventDefault(); setError("");
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 14) { setError("Please enter a valid phone number."); return; }
    if (form.date < localDateValue()) { setError("Please choose today or a future date."); return; }
    setStatus("sending");
    try {
      const guestLabel = form.guests === "60" ? "60+" : form.guests;
      await base44.entities.Reservation.create({ guest_name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), date: form.date, time: "To be discussed", party_size: Number(form.guests), notes: `PRIVATE EVENT ENQUIRY — ${form.occasion}. Estimated guests: ${guestLabel}. ${form.details.trim()}`, status: "new" });
      setStatus("done");
    } catch { setStatus("idle"); setError("The enquiry could not be saved online. Please send it directly through WhatsApp."); }
  }
  return <main className="min-h-screen px-6 pb-24 pt-32 md:px-10"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
    <div><p className="eyebrow">Gather at Raindrop</p><p className="mt-5 rounded-xl border border-primary/20 bg-card/50 p-4 text-sm text-muted-foreground">Sample menu and prices. The cafe's real menu will replace this.</p><h1 className="mt-6 font-display text-[clamp(2.7rem,6vw,4.8rem)] font-light leading-[0.98]">Make room for a <span className="italic text-royal">celebration.</span></h1><p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">Planning a birthday, anniversary or family gathering? Tell the cafe team what you have in mind and ask about group dining options.</p><div className="mt-9 space-y-4 text-sm text-muted-foreground"><p className="flex items-center gap-3"><CalendarDays className="h-4 w-4 text-primary" /> Share your preferred date and guest count</p><p className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-primary" /> Discuss seating, menu and arrangements directly</p></div><Link to="/" hash="reserve" className="btn-ghost mt-8">Regular table reservation</Link></div>
    <div className="royal-panel p-6 md:p-9">{status === "done" ? <div className="py-8"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-5 w-5" /></span><h2 className="mt-6 font-display text-3xl">Enquiry saved</h2><p className="mt-3 text-muted-foreground"><span>Your </span><strong>{form.occasion.toLowerCase()}</strong><span> enquiry has been saved. The cafe team must confirm the date, capacity and arrangements. Send the details to the cafe on WhatsApp for a prompt response.</span></p><a href={whatsapp} target="_blank" rel="noreferrer" className="btn-primary mt-7 w-full"><MessageCircle className="h-4 w-4" /> Notify the cafe on WhatsApp</a><button type="button" onClick={() => { setForm({ name: "", phone: "", email: "", date: "", guests: "10", occasion: "Birthday", details: "" }); setStatus("idle"); }} className="btn-ghost mt-3 w-full">Send another enquiry</button></div> : <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="sm:col-span-2"><span className="eyebrow">Your name</span><input required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={update("name")} className="field mt-2" placeholder="Full name" /></label>
      <label><span className="eyebrow">Phone</span><input required type="tel" minLength={10} maxLength={18} autoComplete="tel" value={form.phone} onChange={update("phone")} className="field mt-2" placeholder="01XXXXXXXXX" /></label>
      <label><span className="eyebrow">Email · optional</span><input type="email" maxLength={120} autoComplete="email" value={form.email} onChange={update("email")} className="field mt-2" placeholder="you@example.com" /></label>
      <label><span className="eyebrow">Occasion</span><select value={form.occasion} onChange={update("occasion")} className="field mt-2"><option>Birthday</option><option>Anniversary</option><option>Family gathering</option><option>Corporate dinner</option><option>Other celebration</option></select></label>
      <label><span className="eyebrow">Preferred date</span><input required type="date" min={today || undefined} value={form.date} onChange={update("date")} className="field mt-2" /></label>
      <label><span className="eyebrow">Estimated guests</span><select value={form.guests} onChange={update("guests")} className="field mt-2">{["6","8","10","12","15","20","25","30","40","50","60+"].map((n) => <option key={n} value={n === "60+" ? "60" : n}>{n}</option>)}</select></label>
      <label className="sm:col-span-2"><span className="eyebrow">Tell us about your plan</span><textarea rows={4} maxLength={600} value={form.details} onChange={update("details")} className="field mt-2 resize-none" placeholder="Preferred time, seating, decorations or special requests..." /></label>
      {error && <div className="sm:col-span-2 text-sm text-destructive" role="alert">{error}<a href={whatsapp} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 text-primary"><MessageCircle className="h-4 w-4" /> Send enquiry on WhatsApp</a></div>}
      <button type="submit" disabled={status === "sending"} className="btn-primary sm:col-span-2">{status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : "Send event enquiry"}</button>
      <p className="sm:col-span-2 text-xs text-muted-foreground">Enquiry only — date, guest capacity, menu, pricing and availability must be confirmed by the cafe.</p>
    </form>}</div>
  </div></main>;
}

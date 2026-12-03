import { useEffect, useState } from "react";
import { Check, Loader2, MessageCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { CAFE } from "./cafe";

const TIMES = ["12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM","10:30 PM","11:00 PM","11:30 PM"];
const SIZES = Array.from({ length: 12 }, (_, index) => index + 1);
const EMPTY = { guest_name: "", phone: "", email: "", date: "", time: "", party_size: "", notes: "", website: "" };
const fieldClass = "field [color-scheme:dark]";
const labelClass = "text-[0.58rem] uppercase tracking-[0.3em] text-primary/80";
const COPY = {
  name: ["Please enter your name.", "আপনার নাম লিখুন।"],
  phone: ["Enter a valid Bangladesh mobile number (01XXXXXXXXX or +8801XXXXXXXXX).", "সঠিক বাংলাদেশি মোবাইল নম্বর লিখুন (01XXXXXXXXX অথবা +8801XXXXXXXXX)।"],
  date: ["Please choose today or a future date.", "আজ অথবা পরের কোনো তারিখ নির্বাচন করুন।"],
  time: ["Please select a reservation time.", "অনুগ্রহ করে বুকিংয়ের সময় নির্বাচন করুন।"],
  guests: ["Please select the number of guests.", "অতিথির সংখ্যা নির্বাচন করুন।"],
  failure: ["Something went wrong. Please try again or contact the cafe on WhatsApp.", "সমস্যা হয়েছে। আবার চেষ্টা করুন অথবা হোয়াটসঅ্যাপে ক্যাফের সঙ্গে যোগাযোগ করুন।"],
  success: ["Thanks, we have your request. The cafe will call you to confirm.", "ধন্যবাদ, আপনার অনুরোধটি পেয়েছি। নিশ্চিত করতে ক্যাফে থেকে আপনাকে ফোন করা হবে।"],
};
function localDateValue() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function validBangladeshMobile(value) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("880")) digits = `0${digits.slice(3)}`;
  return /^01[3-9]\d{8}$/.test(digits);
}
function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (!value || Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export default function ReserveForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [today, setToday] = useState("");
  const [language, setLanguage] = useState("en");
  useEffect(() => {
    setToday(localDateValue());
    const read = () => {
      try { setLanguage(window.localStorage.getItem("raindrop-language") === "bn" ? "bn" : "en"); }
      catch { setLanguage("en"); }
    };
    read();
    window.addEventListener("raindrop-language-change", read);
    return () => window.removeEventListener("raindrop-language-change", read);
  }, []);
  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const t = (key) => COPY[key][language === "bn" ? 1 : 0];
  const whatsappMessage = ["Hello Raindrop Garden Cafe, I would like to request a table.", `Name: ${form.guest_name}`, `Phone: ${form.phone}`, `Date: ${form.date}`, `Time: ${form.time}`, `Guests: ${form.party_size}`, form.email ? `Email: ${form.email}` : "", form.notes ? `Notes: ${form.notes}` : ""].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    // Honeypot: quietly accept bot submissions without storing them.
    if (form.website) { setStatus("done"); return; }
    if (!form.guest_name.trim()) { setError(t("name")); return; }
    if (!validBangladeshMobile(form.phone)) { setError(t("phone")); return; }
    if (!form.date || form.date < localDateValue()) { setError(t("date")); return; }
    if (!form.time) { setError(t("time")); return; }
    if (!form.party_size) { setError(t("guests")); return; }
    setStatus("sending");
    try {
      await base44.entities.Reservation.create({
        guest_name: form.guest_name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        date: form.date,
        time: form.time,
        party_size: Number(form.party_size),
        notes: form.notes.trim(),
        status: "new",
      });
      setStatus("done");
    } catch {
      setStatus("idle");
      setError(t("failure"));
    }
  }

  if (status === "done") return (
    <div className="royal-panel p-8 md:p-10" role="status">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-5 w-5" /></span>
      <h3 className="mt-6 font-display text-2xl">{t("success")}</h3>
      <p className="mt-3 text-muted-foreground">{language === "bn" ? "আপনার অনুরোধটি সংরক্ষিত হয়েছে। বুকিং নিশ্চিত করতে ক্যাফে থেকে ফোন করা হবে।" : "Your request has been saved. The cafe will contact you to confirm availability."}</p>
      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary mt-7 min-h-11 w-full"><MessageCircle className="h-4 w-4" />{language === "bn" ? "হোয়াটসঅ্যাপে ক্যাফেকে জানান" : "Notify the cafe on WhatsApp"}</a>
      <button type="button" onClick={() => { setForm(EMPTY); setStatus("idle"); }} className="btn-ghost mt-3 min-h-11 w-full">{language === "bn" ? "আরেকটি অনুরোধ পাঠান" : "Send another request"}</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="royal-panel p-6 md:p-9">
      <div className="mb-7"><p className="eyebrow">{language === "bn" ? "আপনার সন্ধ্যা শুরু হোক এখানে" : "Your evening starts here"}</p><p className="mt-3 text-sm text-muted-foreground">{language === "bn" ? "টেবিলের অনুরোধ পাঠান। ক্যাফের টিম প্রাপ্যতা নিশ্চিত করবে।" : "Send a table request. The cafe team will confirm availability."}</p></div>
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} /></label></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="sm:col-span-2"><span className={labelClass}>{language === "bn" ? "পুরো নাম" : "Full name"}</span><input minLength={1} maxLength={80} autoComplete="name" value={form.guest_name} onChange={update("guest_name")} placeholder={language === "bn" ? "আপনার পুরো নাম" : "Your full name"} className={`mt-2 ${fieldClass}`} /></label>
        <label><span className={labelClass}>{language === "bn" ? "ফোন নম্বর" : "Phone"}</span><input type="tel" autoComplete="tel" maxLength={18} value={form.phone} onChange={update("phone")} placeholder="01XXXXXXXXX / +8801XXXXXXXXX" className={`mt-2 ${fieldClass}`} /></label>
        <label><span className={labelClass}>{language === "bn" ? "ইমেইল · ঐচ্ছিক" : "Email · optional"}</span><input type="email" autoComplete="email" maxLength={120} value={form.email} onChange={update("email")} placeholder="you@example.com" className={`mt-2 ${fieldClass}`} /></label>
        <label><span className={labelClass}>{language === "bn" ? "তারিখ" : "Date"}</span><input type="date" min={today || undefined} value={form.date} onChange={update("date")} className={`mt-2 ${fieldClass}`} /></label>
        <label><span className={labelClass}>{language === "bn" ? "সময়" : "Time"}</span><select value={form.time} onChange={update("time")} className={`mt-2 ${fieldClass}`}><option value="">{language === "bn" ? "সময় নির্বাচন করুন" : "Select a time"}</option>{TIMES.map((time) => <option key={time} value={time}>{time}</option>)}</select></label>
        <label><span className={labelClass}>{language === "bn" ? "অতিথি" : "Guests"}</span><select value={form.party_size} onChange={update("party_size")} className={`mt-2 ${fieldClass}`}><option value="">{language === "bn" ? "অতিথির সংখ্যা নির্বাচন করুন" : "Select guests"}</option>{SIZES.map((size) => <option key={size} value={size}>{size} {language === "bn" ? "জন" : size === 1 ? "guest" : "guests"}</option>)}</select></label>
        <label className="sm:col-span-2"><span className={labelClass}>{language === "bn" ? "বিশেষ অনুরোধ · ঐচ্ছিক" : "Special request · optional"}</span><textarea rows={3} maxLength={500} value={form.notes} onChange={update("notes")} placeholder={language === "bn" ? "বিশেষ কোনো অনুরোধ থাকলে লিখুন" : "Any special requests"} className={`mt-2 ${fieldClass} resize-none`} /></label>
      </div>
      {error && <div className="mt-5 space-y-3 text-sm text-destructive"><p role="alert">{error}</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-ghost min-h-11 w-full"><MessageCircle className="h-4 w-4" />{language === "bn" ? "হোয়াটসঅ্যাপে বিস্তারিত পাঠান" : "Send details via WhatsApp"}</a></div>}
      <button type="submit" disabled={status === "sending"} className="btn-primary mt-7 min-h-11 w-full disabled:opacity-60">{status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" />{language === "bn" ? "অনুরোধ পাঠানো হচ্ছে…" : "Sending request…"}</> : language === "bn" ? "টেবিল বুকিং অনুরোধ" : "Request a table"}</button>
      <p className="mt-4 text-center text-xs text-muted-foreground">{language === "bn" ? "এটি একটি অনুরোধ, নিশ্চিত বুকিং নয়। ক্যাফে ফোনে বুকিং নিশ্চিত করবে।" : "This is a request, not a confirmed booking. The cafe confirms availability by phone."}</p>
    </form>
  );
}

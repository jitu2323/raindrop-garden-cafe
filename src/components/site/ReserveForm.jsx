import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { CAFE } from "./cafe";

const TIMES = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM", "11:00 PM", "11:30 PM",
];

const SIZES = Array.from({ length: 12 }, (_, index) => index + 1);

const fieldClass = "field [color-scheme:dark]";
const labelClass = "text-[0.58rem] uppercase tracking-[0.3em] text-primary/80";

function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (!value || Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const EMPTY = {
  guest_name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  party_size: "2",
  notes: "",
};

export default function ReserveForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const whatsappMessage = [
    "Hello Raindrop Garden Cafe, I would like to request a table.",
    `Name: ${form.guest_name}`,
    `Phone: ${form.phone}`,
    `Date: ${form.date}`,
    `Time: ${form.time}`,
    `Guests: ${form.party_size}`,
    form.email ? `Email: ${form.email}` : "",
    form.notes ? `Notes: ${form.notes}` : "",
  ].filter(Boolean).join("\n");
  const whatsappPhone = CAFE.phones[0].replace(/\\D/g, "").replace(/^0/, "880");
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setStatus("sending");
    try {
      await base44.entities.Reservation.create({
          guest_name: form.guest_name,
          phone: form.phone,
          email: form.email,
          date: form.date,
          time: form.time,
          party_size: Number(form.party_size),
          notes: form.notes,
          status: "new",
        });
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("The online request could not be saved. You can send the same details through WhatsApp or call the cafe.");
    }
  }

  if (status === "done") {
    return (
      <div className="royal-panel p-8 md:p-10">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-display text-2xl text-foreground">Request received</h3>
        <p className="mt-3 text-muted-foreground">
          Thank you, {form.guest_name.split(" ")[0]}. We have your table request for{" "}
          {form.party_size} {Number(form.party_size) === 1 ? "guest" : "guests"} on {formatDate(form.date)} at{" "}
          {form.time}.
          The cafe confirms bookings by phone, so please keep {form.phone} reachable.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setStatus("idle");
          }}
          className="btn-ghost mt-8"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="royal-panel p-6 md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={labelClass}>Name</span>
          <input
            required
            minLength={2}
            value={form.guest_name}
            onChange={update("guest_name")}
            placeholder="Your full name"
            className={`mt-2 ${fieldClass}`}
          />
        </label>

        <label>
          <span className={labelClass}>Phone</span>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="01XXXXXXXXX"
            className={`mt-2 ${fieldClass}`}
          />
        </label>

        <label>
          <span className={labelClass}>Email (optional)</span>
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            className={`mt-2 ${fieldClass}`}
          />
        </label>

        <label>
          <span className={labelClass}>Date</span>
          <input
            required
            type="date"
            value={form.date}
            onChange={update("date")}
            className={`mt-2 ${fieldClass}`}
          />
        </label>

        <label>
          <span className={labelClass}>Time</span>
          <select required value={form.time} onChange={update("time")} className={`mt-2 ${fieldClass}`}>
            <option value="">Select a time</option>
            {TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className={labelClass}>Guests</span>
          <select value={form.party_size} onChange={update("party_size")} className={`mt-2 ${fieldClass}`}>
            {SIZES.map((size) => (
              <option key={size} value={size}>
                {size} {size === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </label>

        <label className="sm:col-span-2">
          <span className={labelClass}>Anything we should know</span>
          <textarea
            rows={3}
            value={form.notes}
            onChange={update("notes")}
            placeholder="Birthday, garden seating, high chair..."
            className={`mt-2 ${fieldClass} resize-none`}
          />
        </label>
      </div>

      {error && (
        <div className="mt-5 space-y-3 text-sm text-destructive">
          <p>{error}</p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-ghost w-full">
            Send details via WhatsApp
          </a>
        </div>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary mt-7 w-full disabled:opacity-60">
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending
          </>
        ) : (
          "Request a table"
        )}
      </button>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        A request, not a confirmed booking. The cafe confirms by phone.
      </p>
    </form>
  );
}
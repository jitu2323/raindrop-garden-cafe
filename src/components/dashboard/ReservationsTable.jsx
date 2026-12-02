import { Check, Loader2, Phone, X } from "lucide-react";

const STATUS_STYLES = {
  new: "border-primary/40 bg-primary/10 text-primary",
  confirmed: "border-accent/50 bg-accent/10 text-accent",
  declined: "border-destructive/40 bg-destructive/10 text-destructive",
};

function formatDate(value) {
  if (!value) return "No date";
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ReservationsTable({ reservations, onStatus, pendingId }) {
  if (reservations.length === 0) {
    return (
      <div className="royal-panel flex flex-col items-center gap-3 px-6 py-16 text-center">
        <p className="font-display text-2xl">No table requests yet</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Requests sent from the website appear here the moment a guest asks for a table. The cafe admin
          sees every request; other accounts only see their own.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {reservations.map((reservation) => {
        const busy = pendingId === reservation.id;
        const status = reservation.status || "new";
        return (
          <article
            key={reservation.id}
            className="royal-panel grid gap-5 p-5 md:grid-cols-[1.1fr_1fr_auto] md:items-center"
          >
            <div>
              <div className="flex items-center gap-3">
                <p className="font-display text-xl">{reservation.guest_name}</p>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[0.5rem] uppercase tracking-[0.24em] ${STATUS_STYLES[status]}`}
                >
                  {status}
                </span>
              </div>
              <a
                href={`tel:${reservation.phone}`}
                className="mt-1.5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5" />
                {reservation.phone}
              </a>
              {reservation.notes && (
                <p className="mt-2 max-w-sm text-xs italic text-muted-foreground/80">“{reservation.notes}”</p>
              )}
            </div>

            <div className="text-sm text-muted-foreground">
              <p className="text-foreground">{formatDate(reservation.date)}</p>
              <p className="mt-0.5">
                {reservation.time} · {reservation.party_size}{" "}
                {Number(reservation.party_size) === 1 ? "guest" : "guests"}
              </p>
            </div>

            <div className="flex gap-2 md:justify-end">
              <button
                type="button"
                disabled={busy || status === "confirmed"}
                onClick={() => onStatus(reservation.id, "confirmed")}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 text-[0.56rem] uppercase tracking-[0.22em] text-accent transition-colors hover:bg-accent/20 disabled:opacity-40"
              >
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                Confirm
              </button>
              <button
                type="button"
                disabled={busy || status === "declined"}
                onClick={() => onStatus(reservation.id, "declined")}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-destructive/40 bg-destructive/10 px-4 text-[0.56rem] uppercase tracking-[0.22em] text-destructive transition-colors hover:bg-destructive/20 disabled:opacity-40"
              >
                <X className="h-3.5 w-3.5" />
                Decline
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
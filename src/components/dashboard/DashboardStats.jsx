import { CalendarCheck, Clock3, Inbox, Users } from "lucide-react";

export default function DashboardStats({ reservations }) {
  const total = reservations.length;
  const awaiting = reservations.filter((item) => item.status === "new").length;
  const confirmed = reservations.filter((item) => item.status === "confirmed").length;
  const guests = reservations
    .filter((item) => item.status !== "declined")
    .reduce((sum, item) => sum + (item.party_size || 0), 0);

  const tiles = [
    { label: "Total requests", value: total, Icon: Inbox },
    { label: "Awaiting reply", value: awaiting, Icon: Clock3 },
    { label: "Confirmed", value: confirmed, Icon: CalendarCheck },
    { label: "Guests booked", value: guests, Icon: Users },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map(({ label, value, Icon }) => (
        <div key={label} className="royal-panel p-5">
          <div className="flex items-center justify-between">
            <p className="text-[0.54rem] uppercase tracking-[0.28em] text-muted-foreground">{label}</p>
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-4 font-display text-4xl">{value}</p>
        </div>
      ))}
    </div>
  );
}
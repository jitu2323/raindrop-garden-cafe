import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, LogOut, RefreshCw, Search, CalendarDays, QrCode } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import DashboardStats from "@/components/dashboard/DashboardStats";
import ReservationsTable from "@/components/dashboard/ReservationsTable";

export const Route = createFileRoute("/_authed/dashboard")({ ssr: false, head: () => ({ meta: [{ title: "Owner dashboard · Raindrop Garden Cafe" }, { name: "robots", content: "noindex, nofollow, noarchive" }] }), component: DashboardPage });

function DashboardPage() {
  const { user, logout } = useAuth();
  const isCafeAdmin = user?.role === "admin";
  const { data: reservations = [], isLoading, error: loadError, refetch, isFetching } = useQuery({ queryKey: ["dashboard", "reservations"], queryFn: () => base44.entities.Reservation.list("-created_date", 300), refetchInterval: 60000, enabled: isCafeAdmin });
  const [pendingId, setPendingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const visible = useMemo(() => reservations.filter((item) => (filter === "all" || (item.status || "new") === filter) && `${item.guest_name} ${item.phone} ${item.notes || ""}`.toLowerCase().includes(search.toLowerCase())), [reservations, filter, search]);

  async function handleStatus(id, status) {
    setPendingId(id); setError("");
    try { await base44.entities.Reservation.update(id, { status }); await refetch(); }
    catch { setError("That request could not be updated. Check that the signed-in account has the cafe admin role."); }
    finally { setPendingId(null); }
  }
  function exportCsv() {
    const rows = [["Name","Phone","Email","Date","Time","Guests","Status","Notes"], ...visible.map((r) => [r.guest_name,r.phone,r.email,r.date,r.time,r.party_size,r.status,r.notes])];
    const safeCell = (value) => {
      let text = String(value ?? "");
      if (/^\s*[=+\-@]/.test(text)) text = `'${text}`;
      return `"${text.replace(/"/g, '""')}"`;
    };
    const csv = rows.map((row) => row.map(safeCell).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "raindrop-reservations.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (!isCafeAdmin) return <main className="flex min-h-screen items-center justify-center px-6 py-20"><div className="royal-panel w-full max-w-lg p-8 text-center"><p className="eyebrow">Restricted workspace</p><h1 className="mt-5 font-display text-3xl">Cafe admin access required.</h1><p className="mt-4 text-sm leading-relaxed text-muted-foreground">This workspace is limited to authorised Raindrop Garden Cafe staff accounts with the admin role. Ask the app administrator to grant access.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/" className="btn-ghost">Back to website</Link><button type="button" onClick={() => logout()} className="btn-primary"><LogOut className="h-4 w-4" /> Sign out</button></div></div></main>;

  return <div className="min-h-screen bg-background"><header className="sticky top-0 z-40 border-b border-primary/15 bg-background/90 backdrop-blur-xl"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10"><div className="flex items-baseline gap-3"><Link to="/" className="font-royal text-lg tracking-[0.16em] text-royal">RAINDROP</Link><span className="hidden text-[0.54rem] uppercase tracking-[0.3em] text-muted-foreground sm:block">Owner workspace</span></div><div className="flex items-center gap-3"><Link to="/qr-menu" className="hidden items-center gap-2 text-xs text-muted-foreground hover:text-primary sm:flex"><QrCode className="h-4 w-4" /> QR menu</Link><Link to="/" className="hidden items-center gap-2 text-xs text-muted-foreground hover:text-primary sm:flex">View site <ArrowUpRight className="h-3.5 w-3.5" /></Link><button type="button" onClick={() => logout()} className="inline-flex h-10 items-center gap-2 rounded-full border border-primary/25 px-4 text-[0.58rem] uppercase tracking-[0.22em] text-muted-foreground hover:border-primary/60 hover:text-primary"><LogOut className="h-3.5 w-3.5" /> Sign out</button></div></div></header>
    <main className="relative mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16"><div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" /><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Cafe operations</p><h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-tight">Welcome{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : " back"}.</h1><p className="mt-3 max-w-xl text-muted-foreground">Manage incoming table and private-event enquiries. Confirm every booking directly with the guest.</p></div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => refetch()} className="btn-ghost"><RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} /> Refresh</button><button type="button" onClick={exportCsv} className="btn-primary"><Download className="h-4 w-4" /> Export CSV</button></div></div>
    <div className="mt-10"><DashboardStats reservations={reservations} /></div>
    <div className="royal-panel mt-8 flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between"><label className="relative block flex-1"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search guest, phone or enquiry..." className="field pl-11" /></label><div className="flex flex-wrap gap-2">{[["all","All"],["new","New"],["confirmed","Confirmed"],["declined","Declined"]].map(([value,label]) => <button key={value} type="button" onClick={() => setFilter(value)} className={`rounded-full border px-4 py-2 text-xs ${filter === value ? "border-primary/60 bg-primary/10 text-primary" : "border-primary/15 text-muted-foreground"}`}>{label}</button>)}</div></div>
    {loadError && <p className="mt-6 text-sm text-destructive">Could not load bookings. Please refresh and try again.</p>}{error && <p className="mt-6 text-sm text-destructive" role="alert">{error}</p>}{isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading table requests…</p>}
    <div className="mt-8"><ReservationsTable reservations={visible} onStatus={handleStatus} pendingId={pendingId} /></div>
    <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted-foreground"><CalendarDays className="h-4 w-4 text-primary" /> Showing {visible.length} of {reservations.length} recent records · auto-refreshes every minute.</div>
    <div className="mt-4 rounded-xl border border-primary/15 p-4 text-xs leading-relaxed text-muted-foreground">Security note: access is controlled by Base44 sign-in and Reservation entity permissions. Assign the admin role only to authorised cafe staff. This dashboard does not provide menu editing or payment processing yet.</div>
    </main></div>;
}

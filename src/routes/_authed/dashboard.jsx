import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, LogOut } from "lucide-react";
import { listReservations, updateReservationStatus } from "@/lib/server-fns";
import { useAuth } from "@/lib/AuthContext";
import DashboardStats from "@/components/dashboard/DashboardStats";
import ReservationsTable from "@/components/dashboard/ReservationsTable";

export const Route = createFileRoute("/_authed/dashboard")({
  ssr: false,
  loader: () => listReservations(),
  head: () => ({ meta: [{ title: "Bookings · Raindrop Garden Cafe" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const reservations = Route.useLoaderData();
  const { user, logout } = useAuth();
  const router = useRouter();
  const updateStatus = useServerFn(updateReservationStatus);
  const [pendingId, setPendingId] = useState(null);
  const [error, setError] = useState("");

  async function handleStatus(id, status) {
    setPendingId(id);
    setError("");
    try {
      await updateStatus({ data: { id, status } });
      await router.invalidate();
    } catch {
      setError("That request could not be updated. Only the cafe admin can change bookings.");
    } finally {
      setPendingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-primary/15 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          <div className="flex items-baseline gap-3">
            <Link to="/" className="font-royal text-lg tracking-[0.16em] text-royal">
              RAINDROP
            </Link>
            <span className="hidden text-[0.54rem] uppercase tracking-[0.3em] text-muted-foreground sm:block">
              Bookings
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden items-center gap-2 text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary sm:flex"
            >
              View site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-primary/25 px-4 text-[0.58rem] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />

        <p className="eyebrow">Table requests</p>
        <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-tight">
          Good evening{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}.
        </h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Every table request from the website lands here. Confirm by phone, then mark it confirmed.
        </p>

        <div className="mt-10">
          <DashboardStats reservations={reservations} />
        </div>

        {error && <p className="mt-6 text-sm text-destructive">{error}</p>}

        <div className="mt-8">
          <ReservationsTable
            reservations={reservations}
            onStatus={handleStatus}
            pendingId={pendingId}
          />
        </div>
      </main>
    </div>
  );
}
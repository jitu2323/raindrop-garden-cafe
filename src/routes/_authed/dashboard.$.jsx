import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/dashboard/$")({
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow, noarchive" }] }),
  component: DashboardNotFound,
});

function DashboardNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-20">
      <div className="royal-panel w-full max-w-lg p-8 text-center">
        <p className="eyebrow">Owner workspace</p>
        <h1 className="mt-5 font-display text-3xl">Page not found</h1>
        <p className="mt-4 text-sm text-muted-foreground">This dashboard page does not exist.</p>
        <Link to="/dashboard" className="btn-primary mt-7">Back to dashboard</Link>
      </div>
    </main>
  );
}

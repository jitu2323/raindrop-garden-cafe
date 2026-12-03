import { createFileRoute } from "@tanstack/react-router";

const unauthorized = () =>
  Response.json(
    { error: "Unauthorized" },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );

export const Route = createFileRoute("/api/dashboard/$")({
  server: {
    handlers: {
      GET: unauthorized,
      POST: unauthorized,
      PUT: unauthorized,
      PATCH: unauthorized,
      DELETE: unauthorized,
    },
  },
});

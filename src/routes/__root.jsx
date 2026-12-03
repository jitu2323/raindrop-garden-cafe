import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import appCss from "@/index.css?url";
import { BUSINESS } from "../../lib/business.ts";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Raindrop Garden Cafe · Purbachal, Dhaka" },
      { name: "description", content: "Garden dining under the open sky in Purbachal, Dhaka." },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

function RootDocument({ children }) {
  return (
    <html lang="en">
      <head><HeadContent /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({ "@context": "https://schema.org", "@type": "CafeOrCoffeeShop", name: BUSINESS.name, telephone: BUSINESS.phoneDisplay[0], address: { "@type": "PostalAddress", streetAddress: BUSINESS.addressLine1, addressLocality: BUSINESS.addressLine2, addressCountry: "BD" }, openingHours: BUSINESS.hoursSchema })}} /></head>
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

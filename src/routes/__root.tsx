import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { buildCanonicalLink, buildOrganizationSchema, buildRobotsContent, toAbsoluteUrl } from "@/lib/seo";
import { Toaster } from "@/components/ui/sonner";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="text-center">
        <div className="font-display text-7xl text-ink">404</div>
        <p className="mt-2 italic text-stone">This page is not in our atelier.</p>
        <a href="/" className="inline-block mt-6 bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory btn-press hover:bg-clay hover:text-ink">
          Return Home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Janjua Tailors and Suiting | Bespoke Menswear Since 1978" },
      { name: "description", content: "Master tailoring from GT road, gondawala chowk, Gujranwala. Hand-crafted suits, sherwanis, shalwar kameez, and kurta made on demand." },
      { name: "robots", content: buildRobotsContent(true) },
      { property: "og:title", content: "Janjua Tailors and Suiting" },
      { property: "og:description", content: "Bespoke menswear, hand-stitched on GT road, gondawala chowk, Gujranwala since 1978." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Janjua Tailors and Suiting" },
      ...(toAbsoluteUrl("/")
        ? [
            { property: "og:url", content: toAbsoluteUrl("/") },
            { property: "og:image", content: toAbsoluteUrl("/janjua%20tailors%20vc.JPG.jpeg") },
            { name: "twitter:image", content: toAbsoluteUrl("/janjua%20tailors%20vc.JPG.jpeg") },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Janjua Tailors and Suiting" },
      { name: "twitter:description", content: "Bespoke menswear, hand-stitched on GT road, gondawala chowk, Gujranwala since 1978." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon-white-button.svg" },
      { rel: "apple-touch-icon", href: "/favicon-white-button.svg" },
      ...(buildCanonicalLink("/") ? [buildCanonicalLink("/")!] : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div id="app">{children}</div>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const [qc] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <CartProvider>
          <SeoJsonLd data={buildOrganizationSchema()} />
          <Outlet />
          <Toaster />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

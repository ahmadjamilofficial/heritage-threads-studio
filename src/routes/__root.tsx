import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import appCss from "../styles.css?url";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { Toaster } from "@/components/ui/sonner";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-parchment px-4">
      <div className="text-center">
        <div className="font-display text-7xl text-ink">404</div>
        <p className="font-serif-jt italic text-stone mt-2">This page is not in our atelier.</p>
        <a href="/" className="inline-block mt-6 bg-ink text-ivory px-6 py-3 text-[11px] tracking-[0.22em] uppercase btn-press hover:bg-gold hover:text-ink">Return Home</a>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Janjua Tailors & Suiting — Bespoke Menswear Since 1978" },
      { name: "description", content: "Master tailoring from Rawalpindi. Hand-crafted suits, sherwanis, shalwar kameez and kurta — made on demand for the discerning gentleman." },
      { property: "og:title", content: "Janjua Tailors & Suiting" },
      { property: "og:description", content: "Bespoke menswear, hand-stitched in Rawalpindi since 1978." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body><div id="app">{children}</div><Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const [qc] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <CartProvider>
          <Outlet />
          <Toaster />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

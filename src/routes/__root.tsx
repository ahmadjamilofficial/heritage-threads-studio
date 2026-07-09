import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { WhatsAppChat } from "@/components/site/WhatsAppChat";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import {
  buildCanonicalLink,
  buildOrganizationSchema,
  buildSeoMeta,
  buildWebsiteSchema,
} from "@/lib/seo";
import { Toaster } from "@/components/ui/sonner";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="text-center">
        <div className="text-7xl font-semibold text-[#1a1a1a]">404</div>
        <p className="mt-2 text-[14px] text-[#888888]">This page could not be found.</p>
        <a href="/" className="btn-store-primary mt-6">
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
      ...buildSeoMeta({
        title: "Janjua Tailors Gujranwala | Bespoke Suits, Custom Stitching and Menswear",
        description:
          "Janjua Tailors is a Gujranwala tailoring house on GT Road, Gondawala Chowk for bespoke suits, custom stitching, sherwanis, shalwar kameez, wedding wear, and premium menswear.",
        path: "/",
      }),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon-white-button.svg" },
      { rel: "apple-touch-icon", href: "/favicon-white-button.svg" },
      ...(buildCanonicalLink("/") ? [buildCanonicalLink("/")!] : []),
    ],
    scripts: [
      {
        children: `(function(w, d) {
  w.PushEngage = w.PushEngage || [];
  w._peq = w._peq || [];
  PushEngage.push(['init', { appId: '623e412f-6aed-4f8e-94aa-632b1099f42c' }]);
  var e = d.createElement('script');
  e.src = 'https://clientcdn.pushengage.com/sdks/pushengage-web-sdk.js';
  e.async = true;
  e.type = 'text/javascript';
  d.head.appendChild(e);
})(window, document);`,
      },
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
          <SeoJsonLd data={buildWebsiteSchema()} />
          <Outlet />
          <Toaster />
          <WhatsAppChat />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

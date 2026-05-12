const configuredSiteUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim().replace(/\/+$/, "") ?? "";

export const SITE_URL = configuredSiteUrl;

export function toAbsoluteUrl(path = "/") {
  if (!SITE_URL) return "";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function buildCanonicalLink(path = "/") {
  const href = toAbsoluteUrl(path);
  return href ? { rel: "canonical", href } : null;
}

export function buildRobotsContent(index = true) {
  return index
    ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    : "noindex, nofollow";
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: "Janjua Tailors and Suiting",
    description:
      "Pakistani menswear tailoring house for bespoke suits, sherwanis, kurtas, shalwar kameez, and unstitched fabric.",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(SITE_URL ? { image: toAbsoluteUrl("/janjua%20tailors%20vc.JPG.jpeg") } : {}),
    ...(SITE_URL ? { logo: toAbsoluteUrl("/janjua-favicon.svg") } : {}),
    telephone: "+92 322 3213800",
    email: "janjuatailorss@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "GT Road, Gondawala Chowk",
      addressLocality: "Gujranwala",
      addressCountry: "PK",
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(toAbsoluteUrl(item.path) ? { item: toAbsoluteUrl(item.path) } : {}),
    })),
  };
}

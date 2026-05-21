const configuredSiteUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim().replace(/\/+$/, "") ?? "";

export const SITE_URL = configuredSiteUrl;
export const BRAND_NAME = "Janjua Tailors";
export const FULL_BRAND_NAME = "Janjua Tailors and Suiting";
export const DEFAULT_OG_IMAGE_PATH = "/janjua%20tailors%20vc.JPG.jpeg";
export const SEO_KEYWORDS = [
  "Janjua Tailors",
  "Janjua Tailors Gujranwala",
  "tailors in Gujranwala",
  "best tailors in Gujranwala",
  "tailors",
  "suits",
  "tailoring suits",
  "suits tailoring",
  "bespoke suits",
  "custom tailoring",
  "menswear Gujranwala",
  "suiting",
  "shalwar kameez tailoring",
  "wedding suits Gujranwala",
].join(", ");
export const DEFAULT_SEO_TITLE =
  "Janjua Tailors Gujranwala | Tailors for Bespoke Suits, Custom Stitching and Menswear";
export const DEFAULT_SEO_DESCRIPTION =
  "Janjua Tailors is a Gujranwala tailoring house for bespoke suits, custom stitching, wedding wear, shalwar kameez, sherwanis, and premium menswear from GT Road, Gondawala Chowk.";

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

export function buildPageTitle(title?: string) {
  return title ? `${title} | ${BRAND_NAME}` : DEFAULT_SEO_TITLE;
}

export function buildPageDescription(description?: string) {
  return description ?? DEFAULT_SEO_DESCRIPTION;
}

export function humanizeSlug(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function buildSeoMeta({
  title,
  description,
  path = "/",
  type = "website",
}: {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
}) {
  const pageTitle = buildPageTitle(title);
  const pageDescription = buildPageDescription(description);
  const absoluteUrl = toAbsoluteUrl(path);
  const absoluteImage = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH);

  return [
    { title: pageTitle },
    { name: "description", content: pageDescription },
    { name: "keywords", content: SEO_KEYWORDS },
    { name: "robots", content: buildRobotsContent(true) },
    { name: "googlebot", content: buildRobotsContent(true) },
    { name: "author", content: FULL_BRAND_NAME },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: pageDescription },
    { property: "og:type", content: type },
    { property: "og:site_name", content: FULL_BRAND_NAME },
    { property: "og:locale", content: "en_PK" },
    ...(absoluteUrl ? [{ property: "og:url", content: absoluteUrl }] : []),
    ...(absoluteImage
      ? [
          { property: "og:image", content: absoluteImage },
          { name: "twitter:image", content: absoluteImage },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: pageTitle },
    { name: "twitter:description", content: pageDescription },
  ];
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: FULL_BRAND_NAME,
    alternateName: BRAND_NAME,
    description: DEFAULT_SEO_DESCRIPTION,
    keywords: SEO_KEYWORDS,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(SITE_URL ? { image: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH) } : {}),
    ...(SITE_URL ? { logo: toAbsoluteUrl("/janjua-favicon.svg") } : {}),
    telephone: "+92 322 3213800",
    email: "Janjuatailorss@gmail.com",
    priceRange: "$$",
    areaServed: ["Gujranwala", "Punjab", "Pakistan"],
    knowsAbout: [
      "bespoke suits",
      "custom tailoring",
      "suit stitching",
      "wedding wear",
      "sherwani tailoring",
      "shalwar kameez stitching",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "GT Road, Gondawala Chowk",
      addressLocality: "Gujranwala",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00",
      closes: "22:00",
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: FULL_BRAND_NAME,
    alternateName: BRAND_NAME,
    description: DEFAULT_SEO_DESCRIPTION,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    potentialAction: SITE_URL
      ? {
          "@type": "SearchAction",
          target: `${SITE_URL}/shop?query={search_term_string}`,
          "query-input": "required name=search_term_string",
        }
      : undefined,
  };
}

export function buildServiceSchema({
  name,
  description,
  path = "/",
}: {
  name: string;
  description: string;
  path?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "ClothingStore",
      name: FULL_BRAND_NAME,
      ...(SITE_URL ? { url: SITE_URL } : {}),
    },
    areaServed: ["Gujranwala", "Punjab", "Pakistan"],
    serviceType: "Custom tailoring and suit stitching",
    ...(toAbsoluteUrl(path) ? { url: toAbsoluteUrl(path) } : {}),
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

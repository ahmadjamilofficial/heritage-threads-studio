import { stockImages } from "@/lib/stock-images";
import { categories, type SiteCollection } from "@/lib/site-data";

export type MegaMenuConfig = {
  columns: { heading: string; links: { label: string; href: string }[] }[];
  featured: { label: string; href: string; image: string }[];
};

function collectionFeatured(collections: SiteCollection[], slugs: string[]) {
  return slugs
    .map((slug) => collections.find((item) => item.slug === slug))
    .filter(Boolean)
    .map((item) => ({
      label: item!.navLabel || item!.name,
      href: `/collections/${item!.slug}`,
      image: item!.image,
    }));
}

export function buildMegaMenus(collections: SiteCollection[]): Record<string, MegaMenuConfig> {
  const featuredDefaults = collectionFeatured(collections, ["festive-edit", "wedding-house", "summer-light"]);
  const featuredSuits = collectionFeatured(collections, ["office-core", "minimal-line", "wedding-house"]);
  const featuredSherwani = collectionFeatured(collections, ["festive-edit", "wedding-house", "summer-light"]);

  const cat = (slug: string) => categories.find((item) => item.slug === slug);

  return {
    New: {
      columns: [
        {
          heading: "Shop By Category",
          links: [
            { label: "New Arrivals", href: "/shop?cat=new" },
            { label: "Sherwanis", href: "/shop?cat=sherwanis" },
            { label: "Suits", href: "/shop?cat=suits" },
          ],
        },
        {
          heading: "Featured",
          links: [
            { label: "Festive Edit", href: "/collections/festive-edit" },
            { label: "Wedding House", href: "/collections/wedding-house" },
            { label: "Summer Wear", href: "/collections/summer-light" },
          ],
        },
      ],
      featured: featuredDefaults.length
        ? featuredDefaults
        : [
            { label: "Festive Edit", href: "/collections/festive-edit", image: stockImages.sherwaniTraditional },
            { label: "Wedding House", href: "/collections/wedding-house", image: stockImages.sherwaniTraditional },
            { label: "Summer Wear", href: "/collections/summer-light", image: stockImages.yellowShirtWall },
          ],
    },
    Suits: {
      columns: [
        {
          heading: "Shop By Category",
          links: [
            { label: "Suits", href: "/shop?cat=suits" },
            { label: "Waistcoats", href: "/shop?cat=waistcoats" },
            { label: "Dress Shirts", href: "/shop?cat=dress-shirts" },
          ],
        },
        {
          heading: "Shop By Collection",
          links: [
            { label: "Office Core", href: "/collections/office-core" },
            { label: "Minimal Line", href: "/collections/minimal-line" },
            { label: "Wedding House", href: "/collections/wedding-house" },
          ],
        },
      ],
      featured: featuredSuits.length
        ? featuredSuits
        : [
            { label: "Office Core", href: "/collections/office-core", image: stockImages.blackShirtPocket },
            { label: "Minimal Line", href: "/collections/minimal-line", image: stockImages.suitBlueStanding },
            { label: "Wedding House", href: "/collections/wedding-house", image: stockImages.sherwaniTraditional },
          ],
    },
    "Shalwar Kameez": {
      columns: [
        {
          heading: "Shop By Category",
          links: [
            { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez" },
            { label: "Kurta", href: "/shop?cat=kurta" },
            { label: "Unstitched", href: "/shop?cat=unstitched" },
          ],
        },
        {
          heading: "Shop By Collection",
          links: [
            { label: "Summer Wear", href: "/collections/summer-light" },
            { label: "Festive Edit", href: "/collections/festive-edit" },
          ],
        },
      ],
      featured: [
        { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez", image: cat("shalwar-kameez")?.image ?? stockImages.shalwarPool },
        { label: "Summer Wear", href: "/collections/summer-light", image: stockImages.yellowShirtWall },
        { label: "Unstitched", href: "/shop?cat=unstitched", image: stockImages.unstitchedTextile },
      ],
    },
    Sherwanis: {
      columns: [
        {
          heading: "Shop By Category",
          links: [
            { label: "Sherwanis", href: "/shop?cat=sherwanis" },
            { label: "Kurta", href: "/shop?cat=kurta" },
            { label: "Waistcoats", href: "/shop?cat=waistcoats" },
          ],
        },
        {
          heading: "Shop By Collection",
          links: [
            { label: "Wedding House", href: "/collections/wedding-house" },
            { label: "Festive Edit", href: "/collections/festive-edit" },
            { label: "Summer Wear", href: "/collections/summer-light" },
          ],
        },
      ],
      featured: featuredSherwani.length
        ? featuredSherwani
        : [
            { label: "Wedding House", href: "/collections/wedding-house", image: stockImages.sherwaniTraditional },
            { label: "Festive Edit", href: "/collections/festive-edit", image: stockImages.sherwaniTraditional },
            { label: "Sherwanis", href: "/shop?cat=sherwanis", image: stockImages.sherwaniTraditional },
          ],
    },
    Kurta: {
      columns: [
        {
          heading: "Shop By Category",
          links: [
            { label: "Kurta", href: "/shop?cat=kurta" },
            { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez" },
            { label: "Unstitched", href: "/shop?cat=unstitched" },
          ],
        },
        {
          heading: "Featured",
          links: [
            { label: "Summer Wear", href: "/collections/summer-light" },
            { label: "Festive Edit", href: "/collections/festive-edit" },
          ],
        },
      ],
      featured: [
        { label: "Summer Wear", href: "/collections/summer-light", image: stockImages.yellowShirtWall },
        { label: "Kurta", href: "/shop?cat=kurta", image: stockImages.suitBlueSidewalk },
        { label: "Unstitched", href: "/shop?cat=unstitched", image: stockImages.unstitchedTextile },
      ],
    },
    Unstitched: {
      columns: [
        {
          heading: "Shop By Category",
          links: [
            { label: "Unstitched", href: "/shop?cat=unstitched" },
            { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez" },
            { label: "Kurta", href: "/shop?cat=kurta" },
          ],
        },
        {
          heading: "Featured",
          links: [
            { label: "Summer Wear", href: "/collections/summer-light" },
            { label: "Sale", href: "/shop?sale=1" },
          ],
        },
      ],
      featured: [
        { label: "Unstitched", href: "/shop?cat=unstitched", image: stockImages.unstitchedTextile },
        { label: "Summer Wear", href: "/collections/summer-light", image: stockImages.sleevesRollUp },
        { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez", image: stockImages.shalwarPool },
      ],
    },
    Sale: {
      columns: [
        {
          heading: "Shop Sale",
          links: [
            { label: "All Sale", href: "/shop?sale=1" },
            { label: "Sherwanis", href: "/shop?cat=sherwanis" },
            { label: "Dress Shirts", href: "/shop?cat=dress-shirts" },
          ],
        },
        {
          heading: "Collections",
          links: [
            { label: "Festive Edit", href: "/collections/festive-edit" },
            { label: "Summer Wear", href: "/collections/summer-light" },
          ],
        },
      ],
      featured: [
        { label: "Festive Edit", href: "/collections/festive-edit", image: stockImages.sherwaniTraditional },
        { label: "Dress Shirts", href: "/shop?cat=dress-shirts", image: stockImages.dressShirtMug },
        { label: "Unstitched", href: "/shop?cat=unstitched", image: stockImages.unstitchedTextile },
      ],
    },
  };
}

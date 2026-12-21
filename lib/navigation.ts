/**
 * Site navigation for the redesign: used by the new header menu and to find
 * related categories (categories in the same group) on category pages.
 */

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; href?: string; items?: NavLink[] };

const cat = (label: string, slug: string): NavLink => ({ label, href: `/categories/${slug}` });

/**
 * The order here is the business priority (T-shirts, then packaging, then
 * everything else). The menu, /categories, /products, /about and the contact
 * form all follow it.
 */
export const NAV: NavGroup[] = [
  { label: "T-Shirts", href: "/categories/custom-t-shirts" },
  {
    label: "Packaging",
    items: [
      cat("Ecommerce Boxes", "ecommerce-boxes"),
      cat("Hard Drawer Boxes", "hard-drawer-boxes"),
      cat("Cosmetic Boxes", "cosmetic-boxes"),
      cat("Stand Up Pouches", "stand-up-pouches"),
      cat("Ziplock Frosted Bags", "ziplock-frosted-bags"),
      cat("Gift Bags", "gift-bags"),
      cat("Shopping Bags", "shopping-bags"),
      cat("Courier Flyer Bags", "courier-flyer-poly-bags"),
      cat("Butter Paper", "butter-paper"),
      cat("Ribbons", "ribbons"),
    ],
  },
  {
    label: "Cards & Tags",
    items: [
      cat("Business Cards", "business-cards"),
      cat("Wedding Cards", "wedding-cards"),
      cat("Thank You Cards", "thank-you-cards"),
      cat("Jewellery Cards", "jewellery-cards"),
      cat("Label & Hang Tags", "label-hang-tags"),
      cat("Fabric Tags", "fabric-tags"),
    ],
  },
  { label: "Stickers", href: "/categories/stickers" },
  {
    label: "Mugs & Gifts",
    items: [
      cat("Mugs", "mugs"),
      cat("Promotional Products", "promotional-products"),
      cat("Polaroids", "polaroids"),
    ],
  },
  {
    label: "Signs & Flex",
    items: [
      cat("Neon Signs", "neon-signs"),
      cat("3D Boards", "3d-boards"),
      cat("Flex Printing", "flex-designs"),
    ],
  },
  { label: "All Products", href: "/categories" },
  { label: "Blog", href: "/blog" },
];

const slugOf = (href: string) => href.replace("/categories/", "");

const CATEGORY_ORDER = NAV.flatMap((g) => g.items?.map((i) => i.href) ?? [g.href ?? ""])
  .filter((href) => href.startsWith("/categories/"))
  .map(slugOf);

/** Categories in menu order; ones missing from the menu go last. */
export function sortCategories<T extends { slug: string }>(categories: T[]): T[] {
  const rank = (slug: string) => {
    const i = CATEGORY_ORDER.indexOf(slug);
    return i === -1 ? CATEGORY_ORDER.length : i;
  };
  return [...categories].sort((a, b) => rank(a.slug) - rank(b.slug));
}

/** 0 = T-shirts, 1 = packaging, 2 = everything else. */
export function categoryTier(slug: string): number {
  if (slug === "custom-t-shirts") return 0;
  const packaging = NAV.find((g) => g.label === "Packaging");
  return packaging?.items?.some((i) => slugOf(i.href) === slug) ? 1 : 2;
}

/**
 * Up to `limit` category slugs related to `slug`: first the others in the
 * same menu group, then popular ones as filler.
 */
export function relatedCategorySlugs(slug: string, limit = 4): string[] {
  const group = NAV.find((g) => g.items?.some((i) => slugOf(i.href) === slug));
  const sameGroup = (group?.items ?? []).map((i) => slugOf(i.href)).filter((s) => s !== slug);
  const popular = ["custom-t-shirts", "ecommerce-boxes", "stickers", "business-cards", "neon-signs", "wedding-cards"];
  return [...new Set([...sameGroup, ...popular])].filter((s) => s !== slug).slice(0, limit);
}

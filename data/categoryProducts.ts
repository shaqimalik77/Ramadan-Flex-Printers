import categoriesJson from "./categoryProducts.json";
// Photos from the owner. Imported, not placed in /public, because files newly
// added to /public return 404 on Hostinger.
import tshirtsFrontBack from "@/assets/products/tshirts-front-back.jpg";
import tshirtFront from "@/assets/products/tshirt-front.jpg";
import tshirtBack from "@/assets/products/tshirt-back.jpg";
import tshirtHoodieCaps from "@/assets/products/tshirt-hoodie-caps.jpg";

export interface Product {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
}

export interface Category {
  slug: string;
  name: string;
  seoDescription: string[];
  products: Product[];
}

/**
 * Product photos by product slug. They win over the image in
 * categoryProducts.json, which the admin panel rewrites.
 */
const productPhotos: Record<string, string> = {
  "printed-cotton-t-shirts": tshirtFront.src,
  "corporate-branded-t-shirts": tshirtBack.src,
};

export const categoryProducts: Category[] = (categoriesJson as Category[]).map((category) => ({
  ...category,
  products: category.products.map((p) =>
    productPhotos[p.slug] ? { ...p, image: productPhotos[p.slug] } : p
  ),
}));

export function getCategoryBySlug(slug: string): Category | undefined {
  return categoryProducts.find((category) => category.slug === slug);
}

// A few category images in /public/images/categories don't match the slug.
const categoryImageOverrides: Record<string, string> = {
  "label-hang-tags": "label-and-hang-tags.png",
  "stand-up-pouches": "standup-pouches.png",
  "thank-you-cards": "thankyou-cards.png",
  // TEMPORARY: these categories have no photos of their own yet, so they
  // borrow the closest existing image. Replace them with real photos.
  "cosmetic-boxes": "hard-drawer-boxes.png",
  "gift-bags": "ziplock-frosted-bags.png",
  "shopping-bags": "ziplock-frosted-bags.png",
};

/** Cover image for a category card. */
export function getCategoryImage(slug: string): string {
  if (slug === "custom-t-shirts") return tshirtHoodieCaps.src;
  return `/images/categories/${categoryImageOverrides[slug] ?? `${slug}.png`}`;
}

/**
 * Photo for wide (4:3 or wider) frames such as the category page's hero. Only
 * T-shirts have a separate one: front and back side by side, which would be
 * cut through the middle in the square cards.
 */
export function getCategoryWideImage(slug: string): string {
  return slug === "custom-t-shirts" ? tshirtsFrontBack.src : getCategoryImage(slug);
}

/**
 * True when a product has a photo of its own: not the category cover image,
 * and not the same file another product in the category also uses.
 * (Most products reuse the category image; showing it on every card looks
 * repetitive, so those get a text-only card instead.)
 */
export function hasOwnPhoto(product: Product, category: Category): boolean {
  if (!product.image || product.image === getCategoryImage(category.slug)) return false;
  if (product.image.includes("/images/categories/")) return false;
  return category.products.filter((p) => p.image === product.image).length === 1;
}

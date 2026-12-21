import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { brandFont, INK } from "@/lib/brand";
import { categoryProducts, getCategoryImage, hasOwnPhoto } from "@/data/categoryProducts";
import { categoryTier, sortCategories } from "@/lib/navigation";
import { getProductBySlug } from "@/data/productDetails";
import Halftone from "@/components/Halftone";
import InkStripe from "@/components/InkStripe";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import HowToOrder from "@/components/site/HowToOrder";
import ClosingCta from "@/components/site/ClosingCta";
import ProductFinder, { type FinderItem } from "@/components/catalog/ProductFinder";
import { TEXT } from "@/lib/typography";

export const metadata: Metadata = pageMeta({
  title: "All Printing & Packaging Products",
  description:
    "Browse custom T-shirts, boxes, stickers, tags, cards, mugs and promotional products from Ramdan Flex Printers. Printed in Lahore, delivered across Pakistan.",
  path: "/products",
});

/** Every product, searchable and filterable by category. */
export default function ProductsPage() {
  const categories = sortCategories(categoryProducts);
  const items: FinderItem[] = categories.flatMap((c) =>
    c.products.map((p, i) => ({
      slug: p.slug,
      title: p.title,
      description: p.shortDescription,
      // No T-shirt has a photo of its own yet, so the first one shows the
      // category photo; otherwise the page would open with text cards only.
      image: hasOwnPhoto(p, c)
        ? p.image
        : c.slug === "custom-t-shirts" && i === 0
          ? getCategoryImage(c.slug)
          : undefined,
      hasDetails: Boolean(getProductBySlug(p.slug)),
      categorySlug: c.slug,
      categoryName: c.name,
      tier: categoryTier(c.slug),
    }))
  );

  return (
    <main className={`${brandFont.className} bg-white text-neutral-900`}>
      <section className="relative overflow-hidden bg-[#FAF8F5]">
        <Halftone color={INK.magenta} className="-right-24 -top-24 hidden h-[26rem] w-[26rem] sm:block" opacity={0.25} />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-6 sm:pb-12">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
          <div className="mt-8 max-w-3xl sm:mt-12">
            <p className={TEXT.eyebrow}>
              <InkStripe className="h-1.5 w-10" />
              {items.length} products
            </p>
            <h1 className={`mt-5 ${TEXT.display}`}>
              Find your product
            </h1>
            <p className={`mt-5 max-w-2xl ${TEXT.lead}`}>
              Search everything we print, or{" "}
              <Link href="/categories" className="font-medium text-neutral-900 underline underline-offset-4">
                browse by category
              </Link>
              . Every product can carry your logo; ask for a quote on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5">
          <ProductFinder items={items} categories={categories.map((c) => ({ slug: c.slug, name: c.name }))} />
        </div>
      </section>

      <HowToOrder />
      <ClosingCta title="Can't find what you need?" />
    </main>
  );
}

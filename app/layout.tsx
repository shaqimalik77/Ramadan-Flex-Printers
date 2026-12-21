import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NewHeader from "@/components/NewHeader";
import NewFooter from "@/components/NewFooter";
import FloatingWhatsAppSwitch from "@/components/FloatingWhatsAppSwitch";
import ramdanLogo from "@/assets/brand/ramdan-logo.png";
import { siteConfig } from "@/lib/siteConfig";
import { brandFont } from "@/lib/brand";
import { SITE_URL, DEFAULT_OG_IMAGE, absoluteUrl, jsonLd } from "@/lib/seo";

// Font files are in the repo, so builds don't depend on Google (see lib/brand.ts).
const geistSans = localFont({
  src: "../assets/fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "../assets/fonts/geist-mono-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ramdan Flex Printers | Printing & Packaging in Lahore",
    template: "%s | Ramdan Flex Printers",
  },
  description:
    "Custom T-shirts, boxes, stickers, business cards, wedding cards and flex printing in Lahore. Delivery across Pakistan. Get a free quote on WhatsApp.",
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_PK",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
  // Google Search Console ownership (HTML tag method). Keep it, or the
  // site loses its verified status.
  verification: { google: "F506eFWARFb1G4Vk6kvpVX0R6jNd6F8UcBrojldxbRA" },
  // Favicons come from the file conventions app/icon.svg and app/apple-icon.png.
};

// LocalBusiness structured data, shown on every page. Address, phone and
// hours must match the Google Business Profile.
// TODO: add the Facebook / Instagram / Google Business Profile URLs to sameAs.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: siteConfig.name,
  url: SITE_URL,
  logo: absoluteUrl(ramdanLogo.src),
  image: absoluteUrl(DEFAULT_OG_IMAGE.url),
  telephone: "+92-301-7413377",
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lakshmi Chowk, Royal Park",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54000",
    addressCountry: "PK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "23:00",
    },
  ],
  areaServed: { "@type": "Country", name: "Pakistan" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${brandFont.className} min-h-full flex flex-col bg-white text-neutral-900`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(businessJsonLd) }}
        />
        <NewHeader />
        <div className="flex-grow">{children}</div>
        <NewFooter />
        <FloatingWhatsAppSwitch />
      </body>
    </html>
  );
}

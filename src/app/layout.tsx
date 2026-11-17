import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import "./globals.css";
import { SITE_URL, site } from "@/lib/site";
import { graph, personSchema, professionalServiceSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";

// Self-hosted, Latin-subset variable fonts: no third-party request, no layout shift.
const anybody = localFont({
  src: "../fonts/anybody.woff2", variable: "--font-anybody", display: "swap", weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  adjustFontFallback: "Arial",
});
const hanken = localFont({ src: "../fonts/hanken.woff2", variable: "--font-hanken", display: "swap", weight: "100 900", adjustFontFallback: "Arial" });
const jetbrains = localFont({ src: "../fonts/jetbrains.woff2", variable: "--font-jetbrains", display: "swap", weight: "100 800", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.defaultTitle, template: site.titleTemplate },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.siteName,
  authors: [{ name: site.alternateName, url: SITE_URL }],
  creator: site.alternateName,
  publisher: site.alternateName,
  category: "technology",
  formatDetection: { telephone: false, address: false, email: false },
  alternates: {
    canonical: SITE_URL,
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Vijay Thakur — Writing" }] },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: SITE_URL,
    siteName: site.siteName,
    title: site.defaultTitle,
    description: site.description,
  },
  twitter: { card: "summary_large_image", creator: site.twitterHandle, site: site.twitterHandle },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: { "geo.region": "IN-UP", "geo.placename": site.address.locality, "geo.position": `${site.geo.latitude};${site.geo.longitude}`, ICBM: `${site.geo.latitude}, ${site.geo.longitude}` },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#131517" },
  ],
};

// Applies a saved theme before first paint so there is no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anybody.variable} ${hanken.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain">
        <JsonLd data={graph(personSchema(), websiteSchema(), professionalServiceSchema())} />
        {children}
        <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
        <Analytics />
      </body>
    </html>
  );
}

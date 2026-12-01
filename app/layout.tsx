import type { Metadata } from "next";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import SiteFooter from "../components/SiteFooter";
import { GoogleAnalytics } from "@next/third-parties/google";
import HtmlRoot from "../components/HtmlRoot";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// GA4 loads only on the Vercel Production deployment. Local runs (next dev or
// a local next build/start, where VERCEL_ENV is not set) and Vercel Preview
// (VERCEL_ENV=preview) do not load it, so they no longer send events to the
// production GA4 property.
const loadAnalytics = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL("https://haemilkorea.com"),
  title: {
    default: "HAEMIL — Korean culture, K-pop, food, travel, and local stories",
    template: "%s | HAEMIL",
  },
  description:
    "Beautiful Korean stories, told by a local friend. Discover K-pop idols, Korean fan culture, food, travel, language, and everyday moments from inside Korea.",
  keywords: [
    "Korean culture",
    "K-pop",
    "Korean idols",
    "Korean fan culture",
    "Korean food",
    "Korea travel",
    "Korean language",
    "HAEMIL",
  ],
  authors: [{ name: "HAEMIL" }],
  creator: "HAEMIL",
  publisher: "HAEMIL",
  openGraph: {
    type: "website",
    siteName: "HAEMIL",
    title: "HAEMIL — Korean culture, K-pop, food, travel, and local stories",
    description:
      "Beautiful Korean stories, told by a local friend. Discover K-pop idols, Korean fan culture, food, travel, language, and everyday moments from inside Korea.",
    locale: "en_US",
    images: ["/brand/haemil-og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "HAEMIL — Korean culture, K-pop, food, travel, and local stories",
    description:
      "Beautiful Korean stories, told by a local friend. Discover K-pop idols, Korean fan culture, food, travel, language, and everyday moments from inside Korea.",
    images: ["/brand/haemil-og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <HtmlRoot>
      <body className={`${newsreader.variable} ${manrope.variable}`}>
  {children}
  <SiteFooter />

  {loadAnalytics && <GoogleAnalytics gaId="G-S0KL42RWE7" />}
      </body>
    </HtmlRoot>
  );
}
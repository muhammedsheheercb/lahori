import type { Metadata, Viewport } from "next";
import {
  Anton,
  Inter,
  Kaushan_Script,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import type { ReactNode } from "react";
import { RESTAURANT } from "@/data/restaurant";
import { SITE_URL } from "@/data/site";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});
const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-kaushan",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const nastaliq = Noto_Nastaliq_Urdu({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-nastaliq",
  // Only used below the fold, so it should not compete with the hero.
  preload: false,
});

const DESCRIPTION =
  "Authentic Lahori karahi, chargha and slow-cooked nihari in Levenshulme, Manchester. Kilo karahis cooked to order, whole chargha, clay-oven kebabs. Halal.";
const SOCIAL_TITLE = "Lahori — Karahi & Chargha";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Lahori — Karahi & Chargha · Levenshulme, Manchester",
  description: DESCRIPTION,
  applicationName: RESTAURANT.name,
  authors: [{ name: RESTAURANT.name, url: SITE_URL }],
  creator: RESTAURANT.name,
  publisher: RESTAURANT.name,
  keywords: [
    "Lahori karahi",
    "Pakistani food",
    "Lahori food",
    "Halal food",
    "Lahori karahi menu",
    "book a table",
    "Pakistani restaurant Manchester",
    "halal Manchester",
    "karahi Levenshulme",
    "chargha Manchester",
    "nihari",
  ],
  category: "Food & Dining",
  classification: "Restaurant Website",
  // Matches the reference site, which is not indexed.
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
  appleWebApp: { capable: true, title: RESTAURANT.name },
  openGraph: {
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Lahori Karahi & Chargha",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

const fontVariables = [anton, kaushan, inter, nastaliq]
  .map(({ variable }) => variable)
  .join(" ");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <ViewTransitions>
      <html lang="en-GB" className={fontVariables}>
        <body className="grain bg-ink text-cream">{children}</body>
      </html>
    </ViewTransitions>
  );
}

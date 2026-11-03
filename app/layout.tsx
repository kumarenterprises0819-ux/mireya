import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, Rajdhani } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import BagDrawer from "@/components/BagDrawer";
import CookieSettings from "@/components/CookieSettings";
import AccountModal from "@/components/AccountModal";
import WelcomePopup from "@/components/WelcomePopup";
import { getSiteImages, img } from "@/lib/site-images";
import FooterGate from "@/components/FooterGate";
import { Suspense } from "react";

/**
 * Brand font: Amandine, served from public/fonts.
 * Used for everything (body, nav, headings). Weights: 300 light, 400 regular, 500 medium, 700 bold.
 */
const amandine = localFont({
  src: [
    { path: "../public/fonts/Amandine-Light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/Amandine-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "../public/fonts/Amandine-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Amandine-Italic.woff2", weight: "400", style: "italic" },
    { path: "../public/fonts/Amandine-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Amandine-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../public/fonts/Amandine-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/Amandine-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-amandine",
  display: "swap",
});

/** Script accent lines (e.g. under "The Mireya Edit"): Zapfino Extra LT Pro, served from public/fonts. */
/** Didot Bold: product prices. Served from public/fonts. */
const didot = localFont({
  src: [
    { path: "../public/fonts/DidotApple-Regular.woff2", weight: "400" },
    { path: "../public/fonts/DidotApple-Bold.woff2", weight: "700" },
  ],
  variable: "--font-didot",
  display: "swap",
});

const zapfino = localFont({
  src: "../public/fonts/ZapfinoExtraLTPro.woff2",
  variable: "--font-zapfino",
  display: "swap",
});

/** Section headings ("On repeat", "The Cozy Shop", ...): Cormorant Garamond from Google Fonts. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Product card details (subtitle, price): Rajdhani from Google Fonts. */
const rajdhani = Rajdhani({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-rajdhani", display: "swap" });

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Mireya";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Lingerie made to be lived in`,
    template: `%s — ${siteName}`,
  },
  description:
    "Bras, bralettes, sets and sleepwear in sizes XS to 3X. Designed for real days, shipped across the US.",
  openGraph: {
    siteName,
    type: "website",
  },
  appleWebApp: { title: "Mireya", statusBarStyle: "default" },
};

export const viewport = { themeColor: "#FFF8F3" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const S = await getSiteImages();
  return (
    <html lang="en" className={`${amandine.variable} ${cormorant.variable} ${rajdhani.variable} ${zapfino.variable} ${didot.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Suspense fallback={children}>
            <PageTransition>{children}</PageTransition>
          </Suspense>
        </main>
        <FooterGate>
          <Footer />
        </FooterGate>
        <BagDrawer />
        <CookieSettings />
        <AccountModal />
        <WelcomePopup image={img(S, "home.welcome")} />
      </body>
    </html>
  );
}

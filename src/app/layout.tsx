import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://brandrisk.info"),
  title: { default: "Brandrisk idag", template: "%s | BrandRisk" },
  description: "Se aktuell brandrisk och status för eldningsförbud på din plats i Sverige.",
  applicationName: "BrandRisk",
  openGraph: {
    title: "Brandrisk idag",
    description: "Se aktuell brandrisk och status för eldningsförbud på din plats i Sverige.",
    url: "https://brandrisk.info",
    siteName: "BrandRisk",
    locale: "sv_SE",
    type: "website",
    images: [
      {
        url: "https://brandrisk.info/og.png?v=5",
        width: 1200,
        height: 630,
        alt: "Brandrisk idag",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandrisk idag",
    description: "Se aktuell brandrisk och status för eldningsförbud på din plats i Sverige.",
    images: ["https://brandrisk.info/og.png?v=5"],
  },
};

export const viewport: Viewport = { themeColor: "#fffefb", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sv" data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable}`}><body>
    <a className="skip-link" href="#main-content">Hoppa till innehållet</a>
    <div className="site-shell"><SiteHeader />{children}<SiteFooter /></div>
  </body></html>;
}

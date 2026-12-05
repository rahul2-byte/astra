import type { Metadata, Viewport } from "next";
import { Arimo, Jersey_15 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBar } from "@/components/mobile-bar";
import { PixelGarden } from "@/components/pixel-garden/PixelGarden";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const bodyFont = Arimo({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });
const displayFont = Jersey_15({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121114",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description: site.summary,
  openGraph: {
    title: `${site.name} | ${site.title}`,
    description: site.summary,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <PixelGarden />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="site-content-layer">
          <Header />
          {children}
          <Footer />
          <MobileBar />
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

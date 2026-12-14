import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBar } from "@/components/mobile-bar";
import { GridSwitcher } from "@/components/bg-grid/grid-switcher";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const sansFont = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
// Self-hosted: next/font/google's JetBrains Mono URLs break the Turbopack dev server.
const monoFont = localFont({
  src: [
    { path: "./fonts/JetBrainsMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/JetBrainsMono-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});
// Self-hosted Jersey 25: clean, legible pixel face (a lowercase "e" reads as "e"). One cut; the range
// stops browsers from faux-bolding it where CSS asks for weight 600.
const pixelFont = localFont({
  src: [{ path: "./fonts/Jersey25-400.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-pixel",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f1012",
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
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable} ${pixelFont.variable}`}>
      <body>
        <GridSwitcher />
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

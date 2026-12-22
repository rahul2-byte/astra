import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBar } from "@/components/mobile-bar";
import { Paper } from "@/components/pixel/paper";
import { getSiteUrl } from "@/lib/site-url";
import { THEME_COLORS, themeScript } from "@/lib/theme";
import "./globals.css";

// Orion session recording: the inline stub queues identify()/stop() calls until the loader arrives.
const orionStub = `!function(w){var h=w.__orion=w.__orion||{},o=w.orion=w.orion||{};h.q=h.q||[];['identify','stop'].forEach(function(m){var f=function(){h.q.push([m,[].slice.call(arguments)])};f.q=1;if(!o[m])o[m]=f;if(!h[m])h[m]=f})}(window)`;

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
  themeColor: THEME_COLORS.light,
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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${sansFont.variable} ${monoFont.variable} ${pixelFont.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: orionStub }} />
        <script src="https://t.paradigmmachines.ai/pnm2djsmufux55p3iktw.js" async />
      </head>
      <body>
        <Paper />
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

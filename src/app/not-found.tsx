import type { Metadata } from "next";
import { Button } from "@/components/ui";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { robot } from "@/components/pixel/sprites";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <PixelSprite art={robot("unsure")} scale={8} sticker />
      <h1>This page isn’t here.</h1>
      <p>404. That link may be old. Return home or browse the projects.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        <Button href="/" variant="primary">Return home</Button>
        <Button href="/projects" variant="secondary">Browse projects</Button>
      </div>
    </main>
  );
}

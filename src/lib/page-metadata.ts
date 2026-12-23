import type { Metadata } from "next";
import { site } from "@/content/site";

type Page = {
  /** Title in the tab. Leave out on the home page, which uses the site's own. */
  title?: string;
  description: string;
  path: string;
  /** Name of a picture in /public/og, 1200 by 630. */
  image?: string;
  type?: "website" | "article" | "profile";
};

const siteTitle = `${site.name} | ${site.role}`;

/** Everything a search engine or a chat app needs to show a page well: one address, one title, one picture. */
export function pageMetadata({ title, description, path, image = "home", type = "website" }: Page): Metadata {
  const shown = title ? `${title} | ${site.name}` : siteTitle;
  const images = [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: shown }];
  return {
    title: title ?? { absolute: siteTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: shown, description, url: path, siteName: site.name, locale: "en_GB", type, images },
    twitter: { card: "summary_large_image", title: shown, description, images: images.map(({ url }) => url) },
  };
}

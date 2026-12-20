import type { Metadata } from "next";
import { venue } from "@/config/venue";

/** Build consistent per-page metadata (title, description, canonical, Open Graph, Twitter). */
export function pageMeta({
  title,
  description,
  path,
  image = venue.seo.ogImage,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${venue.name} ${venue.city}`,
      description,
      url: path,
      siteName: venue.name,
      locale: "en_GB",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: `${venue.name} — ${title}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${venue.name}`, description, images: [image] },
  };
}

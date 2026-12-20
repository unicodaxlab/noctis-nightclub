export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { venue } from "@/config/venue";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" } // concept site: keep out of search engines,
    sitemap: `${venue.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}

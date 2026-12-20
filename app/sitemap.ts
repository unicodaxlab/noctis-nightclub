export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { venue } from "@/config/venue";
import { events } from "@/data/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = venue.siteUrl.replace(/\/$/, "");
  const pages = ["", "/events", "/vip", "/gallery", "/about", "/djs", "/contact", "/faq", "/guest-list", "/privacy", "/terms", "/cookies", "/accessibility"];
  return [
    ...pages.map((p) => ({
      url: `${base}${p}`,
      lastModified: new Date(),
      changeFrequency: (p === "" || p === "/events" ? "daily" : "monthly") as "daily" | "monthly",
      priority: p === "" ? 1 : p === "/events" || p === "/vip" ? 0.9 : 0.6,
    })),
    ...events.map((e) => ({ url: `${base}/events/${e.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}

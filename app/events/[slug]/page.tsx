import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDetailView } from "@/components/pages/EventDetailView";
import { venue } from "@/config/venue";
import { events, getEvent } from "@/data/events";
import { formatDate } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return { title: "Event not found" };
  return pageMeta({
    title: `${event.title} — ${formatDate(event.date)}`,
    description: `${event.subtitle}. ${event.genres.join(", ")} at ${venue.name}, ${venue.city}. Doors ${event.doors}. Tickets in GBP.`,
    path: `/events/${event.slug}`,
    image: event.image.replace("w=1600", "w=1200&h=630"),
  });
}

export default async function EventPage({ params }: Params) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();
  return <EventDetailView event={event} />;
}

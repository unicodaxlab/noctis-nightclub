import { EventsView } from "@/components/pages/EventsView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "Events & Tickets",
  description: `Club events this weekend and every weekend at ${venue.name}, ${venue.city}. Techno, house, amapiano, R&B and more — tickets in GBP.`,
  path: "/events",
});

export default function Page() {
  return <EventsView />;
}

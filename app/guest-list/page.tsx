import { GuestListView } from "@/components/pages/GuestListView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "Guest List",
  description: `Join the ${venue.name} guest list for priority entry, presales and exclusive access in ${venue.city}.`,
  path: "/guest-list",
});

export default function Page() {
  return <GuestListView />;
}

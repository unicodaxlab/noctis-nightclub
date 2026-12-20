import { DjsView } from "@/components/pages/DjsView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "DJs & Artists",
  description: `Resident and guest DJs performing in ${venue.city} at ${venue.name}. Bios, genres and upcoming appearances.`,
  path: "/djs",
});

export default function Page() {
  return <DjsView />;
}

import { GalleryView } from "@/components/pages/GalleryView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "Gallery",
  description: `Photos from inside ${venue.name}: events, DJs, VIP tables and the best nightlife in ${venue.city}.`,
  path: "/gallery",
});

export default function Page() {
  return <GalleryView />;
}

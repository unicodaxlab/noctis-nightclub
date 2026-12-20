import { AboutView } from "@/components/pages/AboutView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "About Us",
  description: `The story, sound, light and values behind ${venue.name} — the best nightclub in ${venue.city}.`,
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}

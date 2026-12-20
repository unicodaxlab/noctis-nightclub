import { VipView } from "@/components/pages/VipView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "VIP Tables & Bottle Service",
  description: `VIP table bookings in ${venue.city}: bottle service, private hosts, birthday packages and corporate bookings at ${venue.name}.`,
  path: "/vip",
});

export default function Page() {
  return <VipView />;
}

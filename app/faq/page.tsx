import { FaqView } from "@/components/pages/FaqView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "FAQ",
  description: `Age policy, dress code, ID, tickets, refunds, VIP tables, accessibility and responsible drinking at ${venue.name}.`,
  path: "/faq",
});

export default function Page() {
  return <FaqView />;
}

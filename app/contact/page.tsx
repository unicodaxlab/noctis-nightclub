import { ContactView } from "@/components/pages/ContactView";
import { pageMeta } from "@/lib/seo";
import { venue } from "@/config/venue";

export const metadata = pageMeta({
  title: "Contact & Location",
  description: `Find ${venue.name} in ${venue.city}: address, opening times, transport, parking and enquiries.`,
  path: "/contact",
});

export default function Page() {
  return <ContactView />;
}

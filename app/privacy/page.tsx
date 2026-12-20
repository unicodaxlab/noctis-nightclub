import { LegalView } from "@/components/pages/LegalView";
import { legalDocs } from "@/data/legal";
import { pageMeta } from "@/lib/seo";

const doc = legalDocs.privacy;

export const metadata = pageMeta({ title: doc.title, description: doc.intro, path: "/privacy" });

export default function Page() {
  return <LegalView doc={doc} />;
}

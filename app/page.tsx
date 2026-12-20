import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";
import { venue } from "@/config/venue";

export const metadata: Metadata = {
  title: { absolute: venue.seo.defaultTitle },
  description: venue.seo.defaultDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomeView />;
}

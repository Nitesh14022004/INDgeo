import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutPrinciples } from "@/components/about/AboutPrinciples";
import { ServiceCTA } from "@/components/services/ServiceCTA";

export const metadata: Metadata = {
  title: "INDGEOX Geospatial Technologies | About",
  description: "Learn how INDGEOX works with aerial imagery, three-dimensional spatial data and measurement.",
};

export default function AboutPage() {
  return <><AboutHero /><AboutContent /><AboutPrinciples /><ServiceCTA heading="Have a geospatial requirement?" /></>;
}

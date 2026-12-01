import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ApplicationsPreview } from "@/components/home/ApplicationsPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyIndgeox } from "@/components/home/WhyIndgeox";

export const metadata: Metadata = {
  title: "INDGEOX Geospatial Technologies | Precision Beyond Boundaries",
  description:
    "INDGEOX Geospatial Technologies works with Roof Measurement, LiDAR, Photogrammetry and Mapping to turn spatial data into information for measurement and analysis.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <WhyIndgeox />
      <ApplicationsPreview />
      <ContactCTA />
    </>
  );
}

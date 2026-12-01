import type { Metadata } from "next";
import { Reveal } from "@/components/home/Reveal";
import { ServicesOverview } from "@/components/services/ServicesOverview";
import { ServiceCTA } from "@/components/services/ServiceCTA";

export const metadata: Metadata = {
  title: "Geospatial Services | INDGEOX",
  description: "Focused geospatial services from INDGEOX, including Roof Measurement, LiDAR, Photogrammetry and Mapping.",
};

export default function ServicesPage() {
  return <><section className="border-b border-border"><div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 lg:py-36"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Our services</p><h1 className="mt-7 max-w-4xl text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">Geospatial methods for measurement and understanding.</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-muted">INDGEOX works with imagery and three-dimensional spatial data to support mapping, measurement, modelling and analysis.</p></Reveal></div></section><ServicesOverview /><ServiceCTA heading="Need the right geospatial approach?" /></>;
}

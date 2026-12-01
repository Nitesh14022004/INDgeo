import type { Metadata } from "next";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";

export const metadata: Metadata = {
  title: "Mapping & Spatial Data | INDGEOX",
  description: "Explore how mapping workflows can organize spatial information for visualization, measurement and analysis.",
};

export default function MappingPage() {
  return <><ServiceDetail service={getService("mapping")} /><ServiceCTA heading="Need structured spatial information?" /></>;
}

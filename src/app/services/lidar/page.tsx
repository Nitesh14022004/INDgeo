import type { Metadata } from "next";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";

export const metadata: Metadata = { title: "LiDAR | INDGEOX", description: "Explore how LiDAR can support elevation analysis, terrain modelling and three-dimensional mapping." };
export default function LidarPage() { return <><ServiceDetail service={getService("lidar")} /><ServiceCTA heading="Need detailed three-dimensional spatial data?" /></>; }

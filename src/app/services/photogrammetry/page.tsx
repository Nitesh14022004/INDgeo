import type { Metadata } from "next";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";

export const metadata: Metadata = { title: "Photogrammetry | INDGEOX", description: "Explore how photogrammetry can support mapping, measurement, surface modelling and three-dimensional reconstruction." };
export default function PhotogrammetryPage() { return <><ServiceDetail service={getService("photogrammetry")} /><ServiceCTA heading="Need spatial information from imagery?" /></>; }

import type { Metadata } from "next";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";

export const metadata: Metadata = { title: "Roof Measurement | INDGEOX", description: "Explore how suitable aerial data can support the derivation of roof dimensions, areas and geometry." };
export default function RoofMeasurementPage() { return <><ServiceDetail service={getService("roof-measurement")} /><ServiceCTA heading="Need roof geometry from aerial data?" /></>; }

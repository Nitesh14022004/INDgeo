import type { Metadata } from "next";
import { Reveal } from "@/components/home/Reveal";
import { ApplicationsList } from "@/components/applications/ApplicationsList";
import { ServiceCTA } from "@/components/services/ServiceCTA";

export const metadata: Metadata = {
  title: "Applications | INDGEOX Geospatial Technologies",
  description:
    "Explore geospatial applications including aerial mapping, 3D spatial data, terrain analysis, infrastructure, roof measurement and LiDAR mapping.",
};

export default function ApplicationsPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 lg:py-36">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Applications
            </p>
            <h1 className="mt-7 max-w-4xl text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
              Where spatial data becomes useful.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
              Geospatial information can support the measurement, mapping and
              analysis of physical environments and assets. The appropriate
              method depends on the source data and the requirements of the
              application.
            </p>
          </Reveal>
        </div>
      </section>
      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
          <p className="max-w-xl text-sm leading-6 text-muted">
            These are application areas where geospatial methods can be used,
            not completed INDGEOX project claims.
          </p>
        </div>
        <ApplicationsList />
      </section>
      <ServiceCTA heading="Have a specific geospatial requirement?" />
    </>
  );
}

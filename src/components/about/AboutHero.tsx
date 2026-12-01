import { Reveal } from "@/components/home/Reveal";

export function AboutHero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 lg:py-36">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">About INDGEOX</p>
          <h1 className="mt-7 max-w-4xl text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
            Spatial intelligence built around useful data.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
            INDGEOX Geospatial Technologies focuses on converting aerial and
            spatial data into structured information for measurement, mapping
            and analysis.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

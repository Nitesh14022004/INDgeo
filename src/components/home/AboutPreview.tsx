import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { VisualAsset } from "@/components/ui/VisualAsset";

export function AboutPreview() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            About INDGEOX
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
                Spatial data. Structured for decisions.
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
                INDGEOX Geospatial Technologies Private Limited provides
                focused geospatial solutions built around aerial imagery,
                three-dimensional spatial data and measurement. Our work brings
                together established geospatial methods and digital processing
                workflows to convert spatial information into structured, usable
                outputs.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Learn more <ArrowUpRight size={16} />
              </Link>
            </div>
            <VisualAsset
              src="/images/about/about-geospatial.jpg"
              alt="Geospatial analysis visual"
              label="Geospatial intelligence"
              className="aspect-[4/3]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

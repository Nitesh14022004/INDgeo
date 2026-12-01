import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { VisualAsset } from "@/components/ui/VisualAsset";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16 lg:px-8 lg:py-28">
        <Reveal>
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Geospatial technology
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold uppercase leading-[0.94] tracking-[-0.045em] text-foreground sm:text-7xl lg:text-[6.5rem]">
            Precision
            <br />
            Beyond
            <br />
            Boundaries.
          </h1>
          <p className="mt-8 max-w-md text-base leading-7 text-muted sm:text-lg">
            INDGEOX combines photogrammetry, LiDAR and aerial measurement
            workflows to turn spatial data into information that can be
            measured, interpreted and applied.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 bg-accent px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Explore services <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Contact us <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="lg:ml-auto lg:w-[min(100%,42rem)]">
            <VisualAsset
              src="/images/hero/hero-geospatial.jpg"
              alt="Aerial terrain imagery"
              label="Aerial terrain imagery"
              className="aspect-[4/3] sm:aspect-[16/10]"
              priority
            />
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs uppercase tracking-[0.16em] text-muted">
              <span>Data / Terrain / Insight</span>
              <ArrowDownRight size={16} className="text-accent" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

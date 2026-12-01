import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";

const applications = [
  "Aerial mapping",
  "3D spatial data",
  "Terrain analysis",
  "Infrastructure",
  "Roof Measurement",
  "LiDAR mapping",
];

export function ApplicationsPreview() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Applications
          </p>
          <h2 className="mt-5 max-w-md text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
            Where spatial data becomes useful.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid border-t border-border sm:grid-cols-2">
            {applications.map((application, index) => (
              <li
                key={application}
                className="flex items-center justify-between border-b border-border py-5 text-lg capitalize text-foreground sm:pr-8"
              >
                <span className="flex items-center gap-4">
                  <span className="text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {application}
                </span>
                <ArrowUpRight size={17} className="text-muted" />
              </li>
            ))}
          </ul>
          <Link
            href="/applications"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            View applications <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

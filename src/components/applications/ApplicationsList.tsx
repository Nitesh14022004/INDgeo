import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { VisualAsset } from "@/components/ui/VisualAsset";
import { applications } from "@/data/applications";

export function ApplicationsList() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {applications.map((application, index) => (
        <Reveal key={application.number} delay={index * 0.04}>
          <article className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:py-14 lg:grid-cols-[5rem_1fr_0.8fr] lg:items-center lg:gap-10 lg:px-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent">
              {application.number}
            </p>
            <div>
              <h2 className="text-2xl font-medium uppercase tracking-[-0.02em] text-foreground sm:text-3xl">
                {application.title}
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-muted">
                {application.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {application.services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {service.title} <ArrowUpRight size={15} />
                  </Link>
                ))}
              </div>
            </div>
            <VisualAsset
              src={application.imagePath}
              alt={`${application.title} visual`}
              label={application.visualLabel}
              className="aspect-[16/9]"
            />
          </article>
        </Reveal>
      ))}
    </div>
  );
}

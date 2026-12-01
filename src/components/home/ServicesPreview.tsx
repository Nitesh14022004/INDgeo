import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { VisualAsset } from "@/components/ui/VisualAsset";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Our services
          </p>
          <h2 className="mt-5 max-w-2xl text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
            Capture the detail. Understand the space.
          </h2>
        </Reveal>
        <div className="mt-14 divide-y divide-border border-y border-border">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.06}>
              <article className="grid gap-8 py-10 md:grid-cols-[5rem_1fr_1fr] md:items-center md:gap-10 lg:py-14">
                <p className="text-sm font-semibold tracking-[0.14em] text-accent">
                  {service.number}
                </p>
                <div>
                  <h3 className="text-2xl font-medium uppercase tracking-[-0.02em] text-foreground sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-7 text-muted">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    Learn more <ArrowUpRight size={16} />
                  </Link>
                </div>
                <VisualAsset
                  src={service.visualSrc}
                  alt={`${service.title} visual`}
                  label={service.visualLabel}
                  className="aspect-[16/9] transition-transform duration-500 md:hover:scale-[1.02]"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

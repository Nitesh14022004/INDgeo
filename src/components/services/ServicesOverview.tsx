import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { VisualAsset } from "@/components/ui/VisualAsset";
import { services } from "@/data/services";

export function ServicesOverview() {
  return (
    <div className="divide-y divide-border">
      {services.map((service) => (
        <section key={service.slug}>
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:py-20 lg:grid-cols-[5rem_1fr_1fr] lg:items-center lg:gap-10 lg:px-8">
            <Reveal><p className="text-sm font-semibold tracking-[0.14em] text-accent">{service.number}</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-3xl font-medium uppercase tracking-[-0.03em] text-foreground sm:text-4xl">{service.title}</h2>
              <p className="mt-5 max-w-lg leading-7 text-muted">{service.description}</p>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-foreground">{service.outputsLabel}</p>
              <ul className="mt-3 flex max-w-xl flex-wrap gap-x-5 gap-y-2 text-sm text-muted">{service.outputs.slice(0, 4).map((output) => <li key={output}>{output}</li>)}</ul>
              <Link href={service.href} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Explore {service.title} <ArrowUpRight size={16} /></Link>
            </Reveal>
            <Reveal delay={0.1}><VisualAsset src={service.visualSrc} alt={`${service.title} visual`} label={service.visualLabel} className="aspect-[16/10]" /></Reveal>
          </div>
        </section>
      ))}
    </div>
  );
}

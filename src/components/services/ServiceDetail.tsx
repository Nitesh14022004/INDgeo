import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { VisualAsset } from "@/components/ui/VisualAsset";
import type { Service } from "@/data/services";

export function ServiceDetail({ service }: { service: Service }) {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:px-8 lg:py-36">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">{service.number} / {service.title}</p><h1 className="mt-7 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-6xl">{service.heroHeading}</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-muted">{service.heroDescription}</p></Reveal>
          <Reveal delay={0.1}><VisualAsset src={service.visualSrc} alt={`${service.title} visual`} label={service.visualLabel} className="aspect-[4/3]" /></Reveal>
        </div>
      </section>
      {service.gallery && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Roof measurement examples</p>
              <h2 className="mt-5 max-w-3xl text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">Visual references for roof geometry.</h2>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {service.gallery.map((image, index) => (
                <Reveal key={image.src} delay={index * 0.05}>
                  <VisualAsset src={image.src} alt={image.label} label={image.label} className="aspect-[4/3]" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:px-8"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Overview</p></Reveal><Reveal delay={0.08}><h2 className="max-w-3xl text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">{service.overviewHeading}</h2><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{service.overview}</p></Reveal></div>
      </section>
      <section className="bg-surface"><div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Process</p><h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">{service.processHeading}</h2></Reveal><div className="mt-14 grid border-t border-border sm:grid-cols-2">{service.workflow.map((step, index) => <Reveal key={step.title} delay={index * 0.05}><article className="border-b border-border py-8 sm:min-h-52 sm:pr-10 sm:even:border-l sm:even:pl-10 lg:py-10"><p className="text-sm font-semibold text-accent">0{index + 1}</p><h3 className="mt-7 text-lg font-semibold uppercase tracking-[0.05em] text-foreground">{step.title}</h3><p className="mt-3 max-w-sm leading-7 text-muted">{step.description}</p></article></Reveal>)}</div></div></section>
      <section><div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:px-8"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">{service.outputsLabel}</p><h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">Structured outputs for the intended application.</h2></Reveal><Reveal delay={0.08}><ul className="border-t border-border">{service.outputs.map((output, index) => <li key={output} className="flex items-center gap-5 border-b border-border py-5 text-lg text-foreground"><span className="text-xs font-semibold text-accent">0{index + 1}</span>{output}</li>)}</ul></Reveal></div></section>
      <section className="bg-surface"><div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:px-8"><Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Applications</p><h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">Areas where this data can create clarity.</h2></Reveal><Reveal delay={0.08}><ul className="grid border-t border-border sm:grid-cols-2">{service.applications.map((application) => <li key={application} className="border-b border-border py-5 text-lg text-foreground sm:pr-8">{application}</li>)}</ul></Reveal></div></section>
      <section className="border-t border-border"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-8"><Reveal><Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Back to services <ArrowUpRight size={16} /></Link></Reveal></div></section>
    </>
  );
}

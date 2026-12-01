import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { services } from "@/data/services";

const principles = [
  ["Precision", "Measurements and spatial outputs should be derived from appropriate data and processing methods for the intended application."],
  ["Technology", "We use established geospatial methods and digital workflows to process imagery and spatial data."],
  ["Reliability", "Clear workflows and consistent processing help produce structured outputs that can be used with confidence."],
  ["Data-driven thinking", "We focus on turning spatial datasets into information that supports measurement, interpretation and decision-making."],
];

export function AboutPrinciples() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Core capabilities</p><h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">Our core capabilities.</h2></Reveal>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <Link href={service.href} className="group flex items-center justify-between py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:py-9">
                  <span className="flex items-center gap-6"><span className="text-sm font-semibold text-accent">{service.number}</span><span className="text-2xl font-medium uppercase tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent sm:text-3xl">{service.title}</span></span>
                  <ArrowUpRight size={20} className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Our principles</p><h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">What guides our work.</h2></Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(([title, description], index) => <Reveal key={title} delay={index * 0.05}><article className="border-t border-border pt-6"><p className="text-sm font-semibold text-accent">0{index + 1}</p><h3 className="mt-7 text-lg font-semibold uppercase tracking-[0.05em] text-foreground">{title}</h3><p className="mt-3 leading-7 text-muted">{description}</p></article></Reveal>)}
          </div>
        </div>
      </section>
    </>
  );
}

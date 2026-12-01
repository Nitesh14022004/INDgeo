import { Reveal } from "@/components/home/Reveal";

const principles = [
  ["01", "Precision", "Accurate spatial data designed to support confident decisions."],
  ["02", "Technology", "Modern geospatial technologies for efficient data capture and processing."],
  ["03", "Reliability", "Consistent workflows focused on dependable and usable outputs."],
  ["04", "Data-driven", "Turning complex spatial information into practical insight."],
];

export function WhyIndgeox() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Why INDGEOX
          </p>
          <h2 className="mt-5 max-w-2xl text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
            A focused approach to geospatial data.
          </h2>
        </Reveal>
        <div className="mt-14 grid border-t border-border sm:grid-cols-2">
          {principles.map(([number, title, description], index) => (
            <Reveal key={number} delay={index * 0.05}>
              <article className="border-b border-border py-8 sm:min-h-56 sm:pr-10 sm:even:border-l sm:even:pl-10 lg:py-10">
                <p className="text-sm font-semibold tracking-[0.14em] text-accent">{number}</p>
                <h3 className="mt-8 text-xl font-semibold uppercase tracking-[0.05em] text-foreground">
                  {title}
                </h3>
                <p className="mt-3 max-w-sm leading-7 text-muted">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/home/Reveal";

const workflow = [
  ["01", "Capture", "Acquire or receive suitable imagery and spatial data for the area or asset being examined."],
  ["02", "Process", "Prepare and process the source data using appropriate geospatial workflows."],
  ["03", "Analyze", "Extract measurements, spatial relationships and other information relevant to the intended application."],
  ["04", "Deliver", "Organize the resulting information into usable outputs aligned with the project requirement."],
];

export function AboutContent() {
  return (
    <>
      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Company introduction</p></Reveal>
          <Reveal delay={0.08}>
            <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">From spatial data to usable information.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              Geospatial work begins with data, but its value depends on how
              that data is processed and interpreted. INDGEOX focuses on
              structured workflows that move from source imagery or spatial data
              through processing and analysis toward outputs suited to the
              intended application.
              <br /><br />
              Our core capabilities cover Roof Measurement, LiDAR,
              Photogrammetry and Mapping, allowing us to work with image-based and
              three-dimensional spatial information across different measurement
              and mapping requirements.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">What we do</p>
            <h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">From capture to clarity.</h2>
          </Reveal>
          <div className="mt-14 grid border-t border-border sm:grid-cols-2">
            {workflow.map(([number, title, description], index) => (
              <Reveal key={number} delay={index * 0.05}>
                <article className="border-b border-border py-8 sm:min-h-52 sm:pr-10 sm:even:border-l sm:even:pl-10 lg:py-10">
                  <p className="text-sm font-semibold tracking-[0.14em] text-accent">{number}</p>
                  <h3 className="mt-7 text-xl font-semibold uppercase tracking-[0.05em] text-foreground">{title}</h3>
                  <p className="mt-3 max-w-sm leading-7 text-muted">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

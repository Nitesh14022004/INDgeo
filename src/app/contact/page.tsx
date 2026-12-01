import type { Metadata } from "next";
import { Reveal } from "@/components/home/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { companyOffice } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact INDGEOX | Geospatial Technologies",
  description: "Contact INDGEOX Geospatial Technologies for Roof Measurement, LiDAR, Photogrammetry and Mapping requirements.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 lg:py-36">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Contact INDGEOX</p>
            <h1 className="mt-7 max-w-4xl text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">Let&apos;s build from accurate data.</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">Have a geospatial requirement? Tell us what you need to measure, map or understand.</p>
          </Reveal>
        </div>
      </section>
      <section>
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Start a conversation</p>
            <h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-4xl">Tell us what you need to measure, map or understand.</h2>
            <p className="mt-6 max-w-md leading-7 text-muted">Whether you need image-based mapping, three-dimensional spatial data or roof measurements, share your requirement with us and we can discuss the appropriate geospatial approach.</p>
            <div className="mt-12 border-t border-border pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Office location</p>
              <address className="mt-5 max-w-md not-italic leading-7 text-foreground">
                <span className="font-semibold">{companyOffice.name}</span>
                <br />
                {companyOffice.address}
              </address>
              <a
                href={companyOffice.directionsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex text-sm font-semibold uppercase tracking-[0.12em] text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Get directions
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}

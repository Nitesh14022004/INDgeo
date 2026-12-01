import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";

export function ContactCTA() {
  return (
    <section className="border-y border-border bg-accent text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
            Start a conversation
          </p>
          <h2 className="mt-5 max-w-2xl text-3xl font-medium tracking-[-0.03em] sm:text-5xl">
            Let&apos;s build from accurate data.
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-white/75">
            Have a geospatial requirement? Tell us what you need to measure,
            map or understand.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-3 border border-white/60 px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start a conversation <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

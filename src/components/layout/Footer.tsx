import Link from "next/link";
import { companyOffice } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 text-sm text-muted sm:flex-row sm:items-end sm:justify-between lg:px-8">
        <div>
          <p>{companyOffice.name}</p>
          <address className="mt-2 max-w-sm not-italic leading-6">{companyOffice.address}</address>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">Precision Beyond Boundaries.</p>
        </div>
        <Link
          href="/contact"
          className="w-fit text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Contact us
        </Link>
      </div>
    </footer>
  );
}

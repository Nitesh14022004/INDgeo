"use client";

import Image from "next/image";
import { useState } from "react";
import { VisualPlaceholder } from "@/components/home/VisualPlaceholder";

export function VisualAsset({
  src,
  alt,
  label,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <VisualPlaceholder label={label} className={className} />;
  }

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        onError={() => setHasError(true)}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-slate-950/45 to-transparent" />
      <span className="absolute bottom-5 left-5 border border-white/40 bg-slate-950/55 px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white">
        {label}
      </span>
    </div>
  );
}

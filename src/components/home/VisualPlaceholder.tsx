export function VisualPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} image placeholder`}
      className={`relative isolate overflow-hidden bg-slate-200 dark:bg-slate-800 ${className}`}
    >
      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(135deg,transparent_48%,rgba(23,105,170,0.35)_49%,transparent_50%),linear-gradient(25deg,transparent_48%,rgba(23,105,170,0.2)_49%,transparent_50%)] [background-size:42px_42px,68px_68px]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-slate-950/45 to-transparent" />
      <span className="absolute bottom-5 left-5 border border-white/40 bg-slate-950/55 px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white">
        {label}
      </span>
    </div>
  );
}

import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-fg", className)}>
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="10" className="fill-surface-2" />
        <path d="M6 23c5-1 7-8 12-10 3 5 7 7 12 5" fill="none" className="stroke-accent" strokeWidth="2" />
        <path d="M8 22h7l1.5 3.5H26l2.5-5" fill="none" className="stroke-fg" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="13" cy="26.5" r="2" className="fill-accent" />
        <circle cx="25" cy="26.5" r="2" className="fill-accent" />
      </svg>
      {compact ? null : (
        <span className="text-lg font-semibold tracking-wide">
          APS<span className="text-accent">DETAIL</span>
        </span>
      )}
    </span>
  );
}

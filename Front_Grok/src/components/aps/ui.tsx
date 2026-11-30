import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Btn({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "soft" }) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-accent text-on-accent hover:brightness-110",
        variant === "ghost" && "border border-line bg-transparent text-fg hover:bg-surface-2",
        variant === "soft" && "bg-surface-2 text-fg hover:bg-line",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export const control =
  "h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm text-fg outline-none transition placeholder:text-muted focus:border-accent";

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, className)} {...props} />;
}

export function SelectInput({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(control, className)} {...props} />;
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("rounded-2xl border border-line bg-surface", className)}>{children}</section>;
}

export function Pill({ tone, children }: { tone: "ok" | "warn" | "muted"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "text-sm font-medium",
        tone === "ok" && "text-ok",
        tone === "warn" && "text-warn",
        tone === "muted" && "text-muted",
      )}
    >
      {children}
    </span>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-bg/80 p-3 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-2xl border border-line bg-surface p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg" onClick={onClose} aria-label="Fechar">
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Banner({ tone = "warn", children }: { tone?: "warn" | "ok" | "danger"; children: ReactNode }) {
  return (
    <p
      className={cn(
        "rounded-xl border px-3 py-2 text-sm",
        tone === "warn" && "border-warn/40 bg-warn/10 text-warn",
        tone === "ok" && "border-ok/40 bg-ok/10 text-ok",
        tone === "danger" && "border-danger/40 bg-danger/10 text-danger",
      )}
    >
      {children}
    </p>
  );
}

export function Spinner() {
  return (
    <div className="flex min-h-40 items-center justify-center">
      <div className="size-8 animate-spin rounded-full border-2 border-line border-t-accent" aria-label="Carregando" />
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="px-4 py-10 text-center text-sm text-muted">{children}</p>;
}

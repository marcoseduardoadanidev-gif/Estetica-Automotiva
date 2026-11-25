import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const WEEK = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function MonthCalendar({ value, onChange }: { value: Date; onChange: (d: Date) => void }) {
  const [cursor, setCursor] = useState(new Date(value.getFullYear(), value.getMonth(), 1));
  const today = startOfDay(new Date());
  const cells = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const start = new Date(first);
    start.setDate(1 - first.getDay());
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [cursor]);
  const label = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(cursor);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg" aria-label="Mês anterior" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>
          <ChevronLeft className="size-4" />
        </button>
        <p className="text-sm font-semibold capitalize">{label}</p>
        <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg" aria-label="Próximo mês" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {WEEK.map((d) => (
          <span key={d} className="py-1">{d}</span>
        ))}
        {cells.map((d) => {
          const outside = d.getMonth() !== cursor.getMonth();
          const disabled = startOfDay(d) < today;
          const selected = startOfDay(d).getTime() === startOfDay(value).getTime();
          return (
            <button
              key={d.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => onChange(startOfDay(d))}
              className={cn(
                "h-10 rounded-lg text-sm",
                outside && "text-muted/50",
                disabled && "cursor-not-allowed opacity-30",
                selected && "bg-accent font-semibold text-on-accent",
                !selected && !disabled && "hover:bg-surface-2",
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const SLOTS = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Empty, SelectInput, Spinner } from "@/components/aps/ui";
import { brl, parseWhen } from "@/lib/aps/format";
import { useApi, useGuard } from "@/lib/aps/hooks";
import type { OrdemServico, PagamentoOs, ServicoOs } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/relatorios")({ component: Relatorios });

type Range = "30" | "mes" | "tudo";
type Point = { key: string; label: string; value: number };

const PALETTE = ["var(--color-accent)", "var(--color-ok)", "var(--color-warn)", "#6b8cff", "var(--color-muted)"];

function inRange(value: string | null | undefined, range: Range) {
  const d = parseWhen(value);
  if (!d) return false;
  if (range === "tudo") return true;
  const now = new Date();
  if (range === "mes") return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30);
  return d >= start;
}

/** Soma valores por dia (chave AAAA-MM-DD) e devolve em ordem cronológica. */
function groupByDay(rows: { when: string; value: number }[]): Point[] {
  const map = new Map<string, number>();
  for (const r of rows) {
    const d = parseWhen(r.when);
    if (!d) continue;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    map.set(key, (map.get(key) ?? 0) + r.value);
  }
  const keys = [...map.keys()].sort();
  const multiYear = new Set(keys.map((k) => k.slice(0, 4))).size > 1;
  return keys.map((key) => {
    const [y, m, d] = key.split("-");
    return { key, label: multiYear ? `${d}/${m}/${y.slice(2)}` : `${d}/${m}`, value: map.get(key) ?? 0 };
  });
}

function ticks(points: Point[], max = 5) {
  if (points.length <= max) return points.map((_, i) => i);
  const step = (points.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => Math.round(i * step));
}

function LineChart({ data }: { data: Point[] }) {
  if (data.length === 0) return <Empty>Sem pagamentos pagos no período.</Empty>;
  const W = 300;
  const H = 150;
  const padX = 12;
  const padTop = 10;
  const padBottom = 22;
  const max = Math.max(...data.map((p) => p.value), 1);
  const x = (i: number) => (data.length === 1 ? W / 2 : padX + (i * (W - padX * 2)) / (data.length - 1));
  const y = (v: number) => padTop + (1 - v / max) * (H - padTop - padBottom);
  const path = data.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Faturamento por dia">
      <line x1={padX} x2={W - padX} y1={H - padBottom} y2={H - padBottom} stroke="var(--color-line)" />
      {data.length > 1 ? <path d={path} fill="none" stroke="var(--color-accent)" strokeWidth={2} strokeLinejoin="round" /> : null}
      {data.map((p, i) => (
        <circle key={p.key} cx={x(i)} cy={y(p.value)} r={3} fill="var(--color-accent)">
          <title>{`${p.label}: ${brl(p.value)}`}</title>
        </circle>
      ))}
      {ticks(data).map((i) => (
        <text key={data[i].key} x={x(i)} y={H - 6} textAnchor="middle" fontSize={9} fill="var(--color-muted)">
          {data[i].label}
        </text>
      ))}
    </svg>
  );
}

function BarChart({ data }: { data: Point[] }) {
  if (data.length === 0) return <Empty>Nenhum cliente novo no período.</Empty>;
  const W = 300;
  const H = 150;
  const padX = 12;
  const padTop = 14;
  const padBottom = 22;
  const max = Math.max(...data.map((p) => p.value), 1);
  const slot = (W - padX * 2) / data.length;
  const bar = Math.min(28, slot * 0.7);
  const shown = new Set(ticks(data));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Clientes novos por dia">
      <line x1={padX} x2={W - padX} y1={H - padBottom} y2={H - padBottom} stroke="var(--color-line)" />
      {data.map((p, i) => {
        const h = (p.value / max) * (H - padTop - padBottom);
        const cx = padX + slot * i + slot / 2;
        return (
          <g key={p.key}>
            <rect x={cx - bar / 2} y={H - padBottom - h} width={bar} height={h} rx={3} fill="var(--color-accent)">
              <title>{`${p.label}: ${p.value}`}</title>
            </rect>
            <text x={cx} y={H - padBottom - h - 3} textAnchor="middle" fontSize={9} fill="var(--color-fg)">
              {p.value}
            </text>
            {shown.has(i) ? (
              <text x={cx} y={H - 6} textAnchor="middle" fontSize={9} fill="var(--color-muted)">
                {p.label}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function Donut({ data }: { data: { name: string; value: number }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total === 0) return <Empty>Nenhum serviço no período.</Empty>;
  const r = 40;
  const C = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg viewBox="0 0 120 120" className="mx-auto h-full max-h-40" role="img" aria-label="Serviços realizados">
      <g transform="rotate(-90 60 60)">
        {data.map((d, i) => {
          const len = (d.value / total) * C;
          const el = (
            <circle
              key={d.name}
              cx={60}
              cy={60}
              r={r}
              fill="none"
              stroke={PALETTE[i % PALETTE.length]}
              strokeWidth={16}
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-acc}
            >
              <title>{`${d.name}: ${d.value}`}</title>
            </circle>
          );
          acc += len;
          return el;
        })}
      </g>
    </svg>
  );
}

function Relatorios() {
  const guard = useGuard("administrador");
  const allowed = Boolean(guard.user);
  const pagamentos = useApi<PagamentoOs[]>(allowed ? "/PagamentoOs" : null);
  const servicos = useApi<ServicoOs[]>(allowed ? "/ServicosOs" : null);
  const ordens = useApi<OrdemServico[]>(allowed ? "/OrdemServico" : null);
  const [range, setRange] = useState<Range>("tudo");

  const pagos = useMemo(
    () => (pagamentos.data ?? []).filter((p) => Number(p.status) === 2 && inRange(p.data, range)),
    [pagamentos.data, range],
  );
  const total = pagos.reduce((s, p) => s + Number(p.valor), 0);
  const porDia = useMemo(() => groupByDay(pagos.map((p) => ({ when: p.data, value: Number(p.valor) }))), [pagos]);

  const pizza = useMemo(() => {
    const map = new Map<string, number>();
    for (const line of servicos.data ?? []) {
      if (!line.ordemServico || !inRange(line.ordemServico.entrada, range)) continue;
      const nome = line.servico?.tipo ?? "Outros";
      map.set(nome, (map.get(nome) ?? 0) + Number(line.qtd));
    }
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [servicos.data, range]);
  const feitos = pizza.reduce((s, i) => s + i.value, 0);

  const novos = useMemo(() => {
    const first = new Map<number, string>();
    for (const os of ordens.data ?? []) {
      const id = os.checklist?.veiculo?.cliente?.codigo;
      if (id == null || !os.entrada) continue;
      const prev = first.get(id);
      if (!prev || os.entrada < prev) first.set(id, os.entrada);
    }
    const rows = [...first.values()].filter((e) => inRange(e, range)).map((e) => ({ when: e, value: 1 }));
    return groupByDay(rows);
  }, [ordens.data, range]);
  const totalNovos = novos.reduce((s, b) => s + b.value, 0);

  function exportar() {
    const lines = [
      ["data", "valor", "os", "forma"],
      ...pagos.map((p) => [p.data, String(p.valor), String(p.ordemServico?.codigo ?? ""), p.pagamento?.tipo ?? ""]),
    ];
    const csv = lines.map((r) => r.map((c) => `"${c.replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "faturamento-aps.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (!guard.ready || !guard.user) {
    return (
      <div className="min-h-screen bg-bg">
        <Spinner />
      </div>
    );
  }

  const erros = [pagamentos.error, servicos.error, ordens.error].filter(Boolean) as string[];
  const carregando = (pagamentos.loading && !pagamentos.data) || (servicos.loading && !servicos.data) || (ordens.loading && !ordens.data);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Relatórios</h1>
          <p className="text-sm text-muted">Números calculados em cima de pagamentos, serviços e ordens.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SelectInput value={range} onChange={(e) => setRange(e.target.value as Range)} className="w-auto">
            <option value="30">Últimos 30 dias</option>
            <option value="mes">Este mês</option>
            <option value="tudo">Tudo</option>
          </SelectInput>
          <Btn type="button" variant="ghost" onClick={exportar}>
            Exportar
          </Btn>
        </div>
      </div>
      {erros.length > 0 ? (
        <div className="mt-4">
          <Banner tone="danger">Não foi possível carregar parte dos dados: {[...new Set(erros)].join(" · ")}</Banner>
        </div>
      ) : null}
      {carregando ? <Spinner /> : null}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-4">
          <p className="text-sm text-muted">Faturamento</p>
          <p className="text-xs text-muted">Pagamentos com status pago no período</p>
          <p className="mt-2 text-3xl font-semibold">{brl(total)}</p>
          <div className="mt-4 h-52">
            <LineChart data={porDia} />
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted">Serviços realizados</p>
          <p className="mt-2 text-3xl font-semibold">{feitos}</p>
          <div className="mt-2 h-40">
            <Donut data={pizza} />
          </div>
          <ul className="mt-2 space-y-1 text-xs text-muted">
            {pizza.map((item, i) => (
              <li key={item.name} className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="size-2 shrink-0 rounded-full" style={{ background: PALETTE[i % PALETTE.length] }} />
                  <span className="truncate">{item.name}</span>
                </span>
                <span>
                  {item.value} ({feitos ? Math.round((item.value / feitos) * 100) : 0}%)
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted">Clientes novos</p>
          <p className="text-xs text-muted">Primeira OS no período</p>
          <p className="mt-2 text-3xl font-semibold">{totalNovos}</p>
          <div className="mt-4 h-52">
            <BarChart data={novos} />
          </div>
        </Card>
      </div>
    </div>
  );
}

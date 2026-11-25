import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Btn, Card, SelectInput } from "@/components/aps/ui";
import { brl, parseWhen, shortDay } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import type { OrdemServico, PagamentoOs, ServicoOs } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/relatorios")({ component: Relatorios });

type Range = "30" | "mes" | "tudo";

function inRange(value: string, range: Range) {
  const d = parseWhen(value);
  if (!d) return false;
  if (range === "tudo") return true;
  const now = new Date();
  if (range === "mes") return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30);
  return d >= start;
}

function Relatorios() {
  const pagamentos = useApi<PagamentoOs[]>("/PagamentoOs");
  const servicos = useApi<ServicoOs[]>("/ServicosOs");
  const ordens = useApi<OrdemServico[]>("/OrdemServico");
  const [range, setRange] = useState<Range>("30");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const pagos = useMemo(
    () => (pagamentos.data ?? []).filter((p) => p.status === 2 && inRange(p.data, range)),
    [pagamentos.data, range],
  );
  const total = pagos.reduce((s, p) => s + Number(p.valor), 0);
  const porDia = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of pagos) {
      const key = shortDay(p.data);
      map.set(key, (map.get(key) ?? 0) + Number(p.valor));
    }
    return [...map.entries()].map(([dia, valor]) => ({ dia, valor }));
  }, [pagos]);

  const pizza = useMemo(() => {
    const map = new Map<string, number>();
    for (const line of servicos.data ?? []) {
      if (!line.ordemServico || !inRange(line.ordemServico.entrada, range)) continue;
      const nome = line.servico?.tipo ?? "Outros";
      map.set(nome, (map.get(nome) ?? 0) + Number(line.qtd));
    }
    return [...map.entries()].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 5);
  }, [servicos.data, range]);
  const feitos = pizza.reduce((s, i) => s + i.value, 0);

  const barras = useMemo(() => {
    const first = new Map<number, string>();
    for (const os of ordens.data ?? []) {
      const id = os.checklist?.veiculo?.cliente?.codigo;
      if (!id) continue;
      const prev = first.get(id);
      if (!prev || os.entrada < prev) first.set(id, os.entrada);
    }
    const map = new Map<string, number>();
    for (const entrada of first.values()) {
      if (!inRange(entrada, range)) continue;
      const key = shortDay(entrada);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return [...map.entries()].map(([dia, qtd]) => ({ dia, qtd }));
  }, [ordens.data, range]);

  const colors = ["var(--color-accent)", "var(--color-warn)", "var(--color-ok)", "var(--color-muted)", "var(--color-line)"];

  function exportar() {
    const lines = [["data", "valor", "os", "forma"], ...pagos.map((p) => [p.data, String(p.valor), String(p.ordemServico?.codigo ?? ""), p.pagamento?.tipo ?? ""])];
    const csv = lines.map((r) => r.map((c) => `"${c.replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "faturamento-aps.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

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
          <Btn type="button" variant="ghost" onClick={exportar}>Exportar</Btn>
        </div>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-4 xl:col-span-1">
          <p className="text-sm text-muted">Faturamento</p>
          <p className="text-xs text-muted">Total no período</p>
          <p className="mt-2 text-3xl font-semibold">{brl(total)}</p>
          <div className="mt-4 h-52">
            {ready ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={porDia}>
                  <XAxis dataKey="dia" stroke="var(--color-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-line)", borderRadius: 12 }} formatter={(v) => brl(Number(v))} />
                  <Line type="monotone" dataKey="valor" stroke="var(--color-accent)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted">Serviços realizados</p>
          <p className="mt-2 text-3xl font-semibold">{feitos}</p>
          <div className="mt-2 h-40">
            {ready ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pizza} dataKey="value" nameKey="name" innerRadius={42} outerRadius={64} paddingAngle={2}>
                    {pizza.map((entry, i) => <Cell key={entry.name} fill={colors[i % colors.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-line)", borderRadius: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : null}
          </div>
          <ul className="space-y-1 text-xs text-muted">
            {pizza.map((item, i) => (
              <li key={item.name} className="flex justify-between gap-2"><span className="truncate">{item.name}</span><span>{item.value} ({feitos ? Math.round((item.value / feitos) * 100) : 0}%)</span><span className="sr-only">{colors[i]}</span></li>
            ))}
          </ul>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted">Clientes novos</p>
          <p className="text-xs text-muted">Primeira OS no período</p>
          <p className="mt-2 text-3xl font-semibold">{barras.reduce((s, b) => s + b.qtd, 0)}</p>
          <div className="mt-4 h-52">
            {ready ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barras}>
                  <XAxis dataKey="dia" stroke="var(--color-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-line)", borderRadius: 12 }} />
                  <Bar dataKey="qtd" fill="var(--color-accent)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </Card>
      </div>
    </div>
  );
}

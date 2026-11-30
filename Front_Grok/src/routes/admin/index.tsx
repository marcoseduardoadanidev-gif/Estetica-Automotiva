import { Link, createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Sparkles, Users, Wallet } from "lucide-react";
import { Card, Pill, Spinner } from "@/components/aps/ui";
import { agendaText, brl, clock, osTone, parseWhen, sameDay } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import { useSession } from "@/lib/aps/session";
import { canSeeFinance } from "@/lib/aps/permissions";
import type { Cliente, OrdemServico, PagamentoOs, ServicoOs } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/")({ component: Dashboard });

function Dashboard() {
  const ordens = useApi<OrdemServico[]>("/OrdemServico");
  const clientes = useApi<Cliente[]>("/Cliente");
  const servicosOs = useApi<ServicoOs[]>("/ServicosOs");
  const { user } = useSession();
  const verFinanceiro = canSeeFinance(user?.role);
  const pagamentos = useApi<PagamentoOs[]>(verFinanceiro ? "/PagamentoOs" : null);
  const loading = ordens.loading && !ordens.data;
  const today = new Date();
  const doDia = (ordens.data ?? []).filter((os) => {
    const d = parseWhen(os.entrada);
    return d !== null && sameDay(d, today);
  });
  const faturamento = (pagamentos.data ?? [])
    .filter((p) => {
      const d = parseWhen(p.data);
      return p.status === 2 && d !== null && sameDay(d, today);
    })
    .reduce((s, p) => s + Number(p.valor), 0);
  const ativos = (clientes.data ?? []).filter((c) => c.status === 1).length;
  const feitos = (ordens.data ?? []).filter((o) => o.status === 3).length;
  const ranking = new Map<string, number>();
  for (const line of servicosOs.data ?? []) {
    const nome = line.servico?.tipo ?? "Serviço";
    ranking.set(nome, (ranking.get(nome) ?? 0) + Number(line.qtd));
  }
  const top = [...ranking.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = top[0]?.[1] ?? 1;

  if (loading) return <Spinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className={`mt-4 grid gap-3 sm:grid-cols-2 ${verFinanceiro ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
        <Kpi icon={CalendarDays} label="Agendamentos hoje" value={String(doDia.length)} />
        {verFinanceiro ? <Kpi icon={Wallet} label="Faturamento hoje" value={brl(faturamento)} /> : null}
        <Kpi icon={Users} label="Clientes ativos" value={String(ativos)} />
        <Kpi icon={Sparkles} label="Serviços realizados" value={String(feitos)} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card className="p-4">
          <h2 className="font-semibold">Agenda do dia</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {doDia.length === 0 ? <li className="py-6 text-muted">Nenhum horário para hoje.</li> : null}
            {doDia
              .sort((a, b) => a.entrada.localeCompare(b.entrada))
              .map((os) => {
                const nome = os.checklist?.veiculo?.cliente?.nome ?? "Cliente";
                const placa = os.checklist?.veiculo?.placa ?? "—";
                const servico = (servicosOs.data ?? []).find((s) => s.ordemServico?.codigo === os.codigo)?.servico?.tipo ?? "Serviço";
                return (
                  <li key={os.codigo} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3">
                    <span className="text-muted">{clock(os.entrada)}</span>
                    <span className="min-w-0">
                      <span className="block truncate">{nome}</span>
                      <span className="block truncate text-xs text-muted">{servico} · {placa}</span>
                    </span>
                    <Pill tone={osTone(os.status)}>{agendaText(os.status)}</Pill>
                  </li>
                );
              })}
          </ul>
          <Link to="/admin/agendamentos" className="mt-3 inline-flex h-11 items-center rounded-xl border border-line px-4 text-sm">Ver agenda completa</Link>
        </Card>
        <Card className="p-4">
          <h2 className="font-semibold">Serviços mais realizados</h2>
          <ul className="mt-4 space-y-3">
            {top.map(([nome, qtd]) => (
              <li key={nome}>
                <div className="mb-1 flex justify-between text-sm"><span>{nome}</span><span>{qtd}</span></div>
                <div className="h-2 rounded-full bg-surface-2">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${Math.max(8, (qtd / max) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value }: { icon: typeof CalendarDays; label: string; value: string }) {
  return (
    <Card className="flex items-center gap-3 p-4">
      <span className="grid size-10 place-items-center rounded-xl bg-ok/15 text-ok"><Icon className="size-5" /></span>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </Card>
  );
}

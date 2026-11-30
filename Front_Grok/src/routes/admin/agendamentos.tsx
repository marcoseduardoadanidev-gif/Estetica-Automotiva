import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Empty, Field, Modal, SelectInput, Spinner } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { brl, mapOsView, osText, stamp, when } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import type { Item, ItemChecklist, OrdemServico, PagamentoOs, Servico, ServicoOs } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/agendamentos")({ component: Agendamentos });

function Agendamentos() {
  const ordens = useApi<OrdemServico[]>("/OrdemServico");
  const view = useApi<unknown>("/OrdemServico/view/detalhadas");
  const linhas = useApi<ServicoOs[]>("/ServicosOs");
  const servicos = useApi<Servico[]>("/Servico");
  const checks = useApi<ItemChecklist[]>("/ItensChecklist");
  const itens = useApi<Item[]>("/Item");
  const [tab, setTab] = useState<"lista" | "view">("lista");
  const [sel, setSel] = useState<OrdemServico | null>(null);
  const [error, setError] = useState("");
  const [servicoId, setServicoId] = useState(0);
  const rows = useMemo(() => mapOsView(view.data), [view.data]);

  const podeAbrir = (os: OrdemServico) => os.status === 1;

  async function finalizar(id: number) {
    setError("");
    try {
      await api("PUT", `/OrdemServico/sp/finalizar/${id}`);
      // Ao finalizar, os pagamentos em aberto da OS são baixados com a data de HOJE;
      // é essa data que alimenta o "Faturamento hoje" do dashboard.
      try {
        const pagos = await api<PagamentoOs[]>("GET", "/PagamentoOs");
        for (const p of pagos.filter((x) => x.ordemServico?.codigo === id && x.status === 1)) {
          if (!p.pagamento?.codigo) continue;
          await api("PUT", `/PagamentoOs/${id}/${p.pagamento.codigo}`, { ...p, status: 2, data: stamp(new Date()) });
        }
      } catch {
        /* sem permissão financeira: a OS segue finalizada, a baixa fica para o Financeiro */
      }
      setSel(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha ao finalizar");
    }
  }

  async function addServico() {
    if (!sel || !servicoId) return;
    const servico = (servicos.data ?? []).find((s) => s.codigo === servicoId);
    if (!servico) return;
    try {
      await api("POST", "/ServicosOs", {
        qtd: 1,
        valorPraticado: servico.valor,
        servico: { codigo: servico.codigo },
        ordemServico: { codigo: sel.codigo },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha ao lançar serviço");
    }
  }

  if (ordens.loading && !ordens.data) return <Spinner />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Agendamentos</h1>
        <div className="flex gap-2">
          <Btn variant={tab === "lista" ? "primary" : "ghost"} type="button" onClick={() => setTab("lista")}>Ordens</Btn>
          <Btn variant={tab === "view" ? "primary" : "ghost"} type="button" onClick={() => setTab("view")}>View SQL</Btn>
        </div>
      </div>
      {error ? <div className="mt-3"><Banner tone="danger">{error}</Banner></div> : null}
      {ordens.error ? <div className="mt-3"><Banner tone="danger">{ordens.error}</Banner></div> : null}
      {tab === "view" ? (
        <Card className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-muted"><tr><th className="px-4 py-3">Cliente</th><th>Veículo</th><th>Placa</th><th>Entrada</th><th>Situação</th></tr></thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={`${row.placa}-${row.entrada}-${i}`} className="border-t border-line">
                  <td className="px-4 py-3">{row.cliente}</td>
                  <td>{row.modelo}</td>
                  <td>{row.placa}</td>
                  <td>{when(row.entrada)}</td>
                  <td>{row.situacao}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 ? <Empty>A view vw_OrdemServicoDetalhadas não retornou linhas.</Empty> : null}
        </Card>
      ) : (
        <Card className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-muted"><tr><th className="px-4 py-3">OS</th><th>Cliente</th><th>Veículo</th><th>Entrada</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {(ordens.data ?? []).map((os) => (
                <tr key={os.codigo} className="border-t border-line">
                  <td className="px-4 py-3">#{os.codigo}</td>
                  <td>{os.checklist?.veiculo?.cliente?.nome}</td>
                  <td>{os.checklist?.veiculo?.placa} · {os.checklist?.veiculo?.modelo}</td>
                  <td>{when(os.entrada)}</td>
                  <td>{osText(os.status)}</td>
                  <td className="pr-4 text-right">
                    {podeAbrir(os) ? (
                      <button type="button" className="text-accent" onClick={() => setSel(os)}>Abrir</button>
                    ) : (
                      <span className="cursor-not-allowed text-muted" title="OS em andamento ou finalizada não pode ser aberta">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <Modal open={Boolean(sel && podeAbrir(sel))} title={sel ? `OS #${sel.codigo}` : ""} onClose={() => setSel(null)}>
        {sel ? (
          <div className="space-y-3 text-sm">
            <p>{sel.checklist?.veiculo?.cliente?.nome} · {sel.checklist?.veiculo?.placa}</p>
            <p className="text-muted">{when(sel.entrada)} · {osText(sel.status)}</p>
            <ul className="divide-y divide-line">
              {(linhas.data ?? []).filter((s) => s.ordemServico?.codigo === sel.codigo).map((s) => (
                <li key={s.servico?.codigo} className="flex justify-between py-2"><span>{s.servico?.tipo}</span><span>{brl(s.valorPraticado)}</span></li>
              ))}
            </ul>
            <div className="flex gap-2">
              <Field label="Lançar serviço">
                <SelectInput value={servicoId} onChange={(e) => setServicoId(Number(e.target.value))}>
                  <option value={0}>Selecione</option>
                  {(servicos.data ?? []).map((s) => <option key={s.codigo} value={s.codigo}>{s.tipo}</option>)}
                </SelectInput>
              </Field>
            </div>
            <Btn type="button" variant="ghost" onClick={() => void addServico()}>Adicionar à OS</Btn>
            <h3 className="pt-2 font-semibold">Checklist</h3>
            <ul className="text-muted">
              {(checks.data ?? []).filter((i) => i.checklist?.id === sel.checklist?.id).map((i) => (
                <li key={i.item?.codigo}>{i.item?.nomeItem} · {i.status === 1 ? "OK" : "Avaria"} {i.observacao ? `· ${i.observacao}` : ""}</li>
              ))}
            </ul>
            <ChecklistAdd checklistId={sel.checklist?.id ?? 0} itens={itens.data ?? []} />
            {sel.status !== 3 ? <Btn type="button" className="w-full" onClick={() => void finalizar(sel.codigo)}>Finalizar OS</Btn> : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

function ChecklistAdd({ checklistId, itens }: { checklistId: number; itens: Item[] }) {
  const [item, setItem] = useState(itens[0]?.codigo ?? 0);
  const [msg, setMsg] = useState("");
  if (!checklistId) return null;
  return (
    <form
      className="flex flex-wrap items-end gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setMsg("");
        api("POST", "/ItensChecklist", { qtd: 1, status: 1, observacao: null, checklist: { id: checklistId }, item: { codigo: item } })
          .then(() => setMsg("Item incluído."))
          .catch((err: unknown) => setMsg(err instanceof Error ? err.message : "Falha"));
      }}
    >
      <SelectInput value={item} onChange={(e) => setItem(Number(e.target.value))}>
        {itens.map((i) => <option key={i.codigo} value={i.codigo}>{i.nomeItem}</option>)}
      </SelectInput>
      <Btn type="submit" variant="ghost">Item OK</Btn>
      {msg ? <span className="text-xs text-muted">{msg}</span> : null}
    </form>
  );
}

import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Empty, Field, SelectInput, Spinner } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { brl, mapPagamentoView, payText, stamp, when } from "@/lib/aps/format";
import { useApi, useGuard } from "@/lib/aps/hooks";
import type { OrdemServico, Pagamento, PagamentoOs } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/financeiro")({ component: Financeiro });

function Financeiro() {
  const guard = useGuard("administrador");
  const allowed = Boolean(guard.user);
  const lista = useApi<PagamentoOs[]>(allowed ? "/PagamentoOs" : null);
  const view = useApi<unknown>(allowed ? "/PagamentoOs/view/detalhados" : null);
  const formas = useApi<Pagamento[]>(allowed ? "/Pagamento" : null);
  const ordens = useApi<OrdemServico[]>(allowed ? "/OrdemServico" : null);
  const [tab, setTab] = useState<"lista" | "view">("lista");
  const [error, setError] = useState("");
  const [os, setOs] = useState(0);
  const [pag, setPag] = useState(2);
  const [valor, setValor] = useState("100");
  const rows = useMemo(() => mapPagamentoView(view.data), [view.data]);
  const recebido = (lista.data ?? []).filter((p) => p.status === 2).reduce((s, p) => s + Number(p.valor), 0);
  const aberto = (lista.data ?? []).filter((p) => p.status === 1).reduce((s, p) => s + Number(p.valor), 0);

  async function baixar(item: PagamentoOs) {
    const osCod = item.ordemServico?.codigo;
    const pagCod = item.pagamento?.codigo;
    if (!osCod || !pagCod) return;
    setError("");
    try {
      await api("PUT", `/PagamentoOs/${osCod}/${pagCod}`, { ...item, status: 2, data: stamp(new Date()) });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha na baixa");
    }
  }

  async function lancar(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("POST", "/PagamentoOs", { valor: Number(valor), status: 1, ordemServico: { codigo: os }, pagamento: { codigo: pag } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao lançar");
    }
  }

  if (!guard.ready || !guard.user) return <Spinner />;
  if (lista.loading && !lista.data) return <Spinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Financeiro</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Card className="p-4"><p className="text-sm text-muted">Recebido</p><p className="text-2xl font-semibold text-ok">{brl(recebido)}</p></Card>
        <Card className="p-4"><p className="text-sm text-muted">Em aberto</p><p className="text-2xl font-semibold text-warn">{brl(aberto)}</p></Card>
      </div>
      <div className="mt-4 flex gap-2">
        <Btn variant={tab === "lista" ? "primary" : "ghost"} type="button" onClick={() => setTab("lista")}>Lançamentos</Btn>
        <Btn variant={tab === "view" ? "primary" : "ghost"} type="button" onClick={() => setTab("view")}>View SQL</Btn>
      </div>
      {error ? <div className="mt-3"><Banner tone="danger">{error}</Banner></div> : null}
      {tab === "view" ? (
        <Card className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-muted"><tr><th className="px-4 py-3">Cliente</th><th>Placa</th><th>OS</th><th>Tipo</th><th>Valor</th><th>Situação</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={`${r.os}-${r.tipo}-${i}`} className="border-t border-line">
                  <td className="px-4 py-3">{r.cliente}</td><td>{r.placa}</td><td>#{r.os}</td><td>{r.tipo}</td><td>{brl(r.valor)}</td><td>{r.situacao}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 ? <Empty>Sem pagamentos na view.</Empty> : null}
        </Card>
      ) : (
        <>
          <Card className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="text-muted"><tr><th className="px-4 py-3">OS</th><th>Forma</th><th>Data</th><th>Valor</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {(lista.data ?? []).map((p) => (
                  <tr key={`${p.ordemServico?.codigo}-${p.pagamento?.codigo}`} className="border-t border-line">
                    <td className="px-4 py-3">#{p.ordemServico?.codigo}</td>
                    <td>{p.pagamento?.tipo}</td>
                    <td>{when(p.data)}</td>
                    <td>{brl(p.valor)}</td>
                    <td>{payText(p.status)}</td>
                    <td className="pr-4 text-right">{p.status === 1 ? <button type="button" className="text-accent" onClick={() => void baixar(p)}>Dar baixa</button> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card className="mt-4 p-4">
            <h2 className="font-semibold">Novo lançamento</h2>
            <form className="mt-3 grid gap-3 sm:grid-cols-4" onSubmit={lancar}>
              <Field label="OS">
                <SelectInput value={os} onChange={(e) => setOs(Number(e.target.value))}>
                  <option value={0}>Selecione</option>
                  {(ordens.data ?? []).map((o) => <option key={o.codigo} value={o.codigo}>#{o.codigo}</option>)}
                </SelectInput>
              </Field>
              <Field label="Forma">
                <SelectInput value={pag} onChange={(e) => setPag(Number(e.target.value))}>
                  {(formas.data ?? []).map((f) => <option key={f.codigo} value={f.codigo}>{f.tipo}</option>)}
                </SelectInput>
              </Field>
              <Field label="Valor"><input className="h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm" type="number" min="0.01" step="0.01" value={valor} onChange={(e) => setValor(e.target.value)} /></Field>
              <div className="flex items-end"><Btn type="submit" className="w-full">Lançar</Btn></div>
            </form>
          </Card>
        </>
      )}
    </div>
  );
}

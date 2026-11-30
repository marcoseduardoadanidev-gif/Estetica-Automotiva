import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Empty, Field, Modal, SelectInput, Spinner, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { mapHistorico, when } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import type { CategoriaVeiculo, Cliente, Veiculo } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/veiculos")({ component: VeiculosPage });

function VeiculosPage() {
  const veiculos = useApi<Veiculo[]>("/Veiculo");
  const clientes = useApi<Cliente[]>("/Cliente");
  const cats = useApi<CategoriaVeiculo[]>("/Categoria");
  const historico = useApi<unknown>("/Veiculo/view/historico");
  const [tab, setTab] = useState<"lista" | "hist">("lista");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ placa: "", cor: "Preto", modelo: "", veiculoCat: 1, veiculoCli: 0 });
  const rows = mapHistorico(historico.data);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("POST", "/Veiculo/sp/cadastrar", { ...form, status: 1 });
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao cadastrar");
    }
  }

  if (veiculos.loading && !veiculos.data) return <Spinner />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Veículos</h1>
        <div className="flex gap-2">
          <Btn variant={tab === "lista" ? "primary" : "ghost"} type="button" onClick={() => setTab("lista")}>Frota</Btn>
          <Btn variant={tab === "hist" ? "primary" : "ghost"} type="button" onClick={() => setTab("hist")}>Histórico</Btn>
          <Btn type="button" onClick={() => { setForm({ placa: "", cor: "Preto", modelo: "", veiculoCat: cats.data?.[0]?.codigo ?? 1, veiculoCli: clientes.data?.[0]?.codigo ?? 0 }); setOpen(true); }}>Novo</Btn>
        </div>
      </div>
      {error ? <div className="mt-3"><Banner tone="danger">{error}</Banner></div> : null}
      {tab === "hist" ? (
        <Card className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-muted"><tr><th className="px-4 py-3">Veículo</th><th>Placa</th><th>OS</th><th>Serviço</th><th>Entrada</th><th>Situação</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={`${r.os}-${r.servico}-${i}`} className="border-t border-line">
                  <td className="px-4 py-3">{r.veiculo}</td><td>{r.placa}</td><td>#{r.os}</td><td>{r.servico}</td><td>{when(r.entrada)}</td><td>{r.situacao}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 ? <Empty>Sem histórico.</Empty> : null}
        </Card>
      ) : (
        <Card className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-muted"><tr><th className="px-4 py-3">Placa</th><th>Modelo</th><th>Cor</th><th>Categoria</th><th>Cliente</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {(veiculos.data ?? []).map((v) => (
                <tr key={v.placa} className="border-t border-line">
                  <td className="px-4 py-3">{v.placa}</td>
                  <td>{v.modelo}</td>
                  <td>{v.cor}</td>
                  <td>{v.categoria?.classificacao}</td>
                  <td>{v.cliente?.nome}</td>
                  <td>{v.status === 1 ? "Ativo" : "Inativo"}</td>
                  <td className="pr-4 text-right">
                    <button type="button" className="text-danger" onClick={() => api("DELETE", `/Veiculo/${v.placa}`).catch((err: unknown) => setError(err instanceof Error ? err.message : "Falha"))}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <Modal open={open} title="Cadastrar veículo" onClose={() => setOpen(false)}>
        <form className="space-y-3" onSubmit={save}>
          <Field label="Placa"><TextInput required maxLength={7} value={form.placa} onChange={(e) => setForm({ ...form, placa: e.target.value.toUpperCase() })} /></Field>
          <Field label="Modelo"><TextInput required value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} /></Field>
          <Field label="Cor"><TextInput required value={form.cor} onChange={(e) => setForm({ ...form, cor: e.target.value })} /></Field>
          <Field label="Categoria">
            <SelectInput value={form.veiculoCat} onChange={(e) => setForm({ ...form, veiculoCat: Number(e.target.value) })}>
              {(cats.data ?? []).map((c) => <option key={c.codigo} value={c.codigo}>{c.classificacao}</option>)}
            </SelectInput>
          </Field>
          <Field label="Cliente">
            <SelectInput value={form.veiculoCli} onChange={(e) => setForm({ ...form, veiculoCli: Number(e.target.value) })}>
              {(clientes.data ?? []).map((c) => <option key={c.codigo} value={c.codigo}>{c.nome}</option>)}
            </SelectInput>
          </Field>
          <Btn type="submit" className="w-full">Cadastrar</Btn>
        </form>
      </Modal>
    </div>
  );
}

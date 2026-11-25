import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Field, Modal, Spinner, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { brl, serviceArt } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import type { Servico } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/servicos")({ component: ServicosAdmin });

function ServicosAdmin() {
  const servicos = useApi<Servico[]>("/Servico");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Servico | null>(null);
  const [tipo, setTipo] = useState("");
  const [valor, setValor] = useState("80");
  const [error, setError] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      if (edit) await api("PUT", `/Servico/${edit.codigo}`, { tipo, valor: Number(valor) });
      else await api("POST", "/Servico", { tipo, valor: Number(valor) });
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao salvar");
    }
  }

  if (servicos.loading && !servicos.data) return <Spinner />;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Serviços</h1>
        <Btn type="button" onClick={() => { setEdit(null); setTipo(""); setValor("80"); setOpen(true); }}>Novo serviço</Btn>
      </div>
      {error ? <div className="mt-3"><Banner tone="danger">{error}</Banner></div> : null}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {(servicos.data ?? []).map((s) => (
          <Card key={s.codigo} className="overflow-hidden">
            <img src={serviceArt(s.tipo)} alt="" className="h-32 w-full object-cover" />
            <div className="flex items-start justify-between gap-3 p-4">
              <div>
                <p className="font-medium">{s.tipo}</p>
                <p className="text-sm text-accent">{brl(s.valor)}</p>
              </div>
              <div className="flex flex-col items-end gap-2 text-sm">
                <button type="button" className="text-accent" onClick={() => { setEdit(s); setTipo(s.tipo); setValor(String(s.valor)); setOpen(true); }}>Editar</button>
                <button type="button" className="text-danger" onClick={() => api("DELETE", `/Servico/${s.codigo}`).catch((err: unknown) => setError(err instanceof Error ? err.message : "Falha"))}>Excluir</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={open} title={edit ? "Editar serviço" : "Novo serviço"} onClose={() => setOpen(false)}>
        <form className="space-y-3" onSubmit={save}>
          <Field label="Descrição"><TextInput required value={tipo} onChange={(e) => setTipo(e.target.value)} /></Field>
          <Field label="Valor"><TextInput required type="number" min="0" step="0.01" value={valor} onChange={(e) => setValor(e.target.value)} /></Field>
          <Btn type="submit" className="w-full">Salvar</Btn>
        </form>
      </Modal>
    </div>
  );
}

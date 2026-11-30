import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Field, Modal, Pill, SelectInput, Spinner, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { useApi } from "@/lib/aps/hooks";
import type { CategoriaCliente, Cliente } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/clientes")({ component: ClientesPage });

const empty = { nome: "", cpf: "", fone: "", email: "", observacao: "", clienteAvl: 6 };

function ClientesPage() {
  const clientes = useApi<Cliente[]>("/Cliente");
  const cats = useApi<CategoriaCliente[]>("/CategoriaCliente");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Cliente | null>(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  function startNew() {
    setEdit(null);
    setForm(empty);
    setOpen(true);
  }
  function startEdit(c: Cliente) {
    setEdit(c);
    setForm({ nome: c.nome, cpf: c.cpf, fone: c.fone, email: c.email, observacao: c.observacao ?? "", clienteAvl: c.categoriaCliente?.codigo ?? 6 });
    setOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      if (edit) {
        await api("PUT", `/Cliente/${edit.codigo}`, { ...edit, ...form, observacao: form.observacao || null, categoriaCliente: { codigo: form.clienteAvl } });
      } else {
        await api("POST", "/Cliente/sp/cadastrar", { ...form, status: 1, observacao: form.observacao || null });
      }
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao salvar");
    }
  }

  // O banco não deixa excluir cliente com histórico, então alternamos ativo (1) / inativo (2).
  async function alternarStatus(c: Cliente) {
    setError("");
    const inativando = c.status === 1;
    if (inativando && !window.confirm(`Inativar ${c.nome}? O cliente não conseguirá mais entrar no sistema.`)) return;
    try {
      await api("PUT", `/Cliente/${c.codigo}`, { ...c, status: inativando ? 2 : 1 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao alterar o status");
    }
  }

  if (clientes.loading && !clientes.data) return <Spinner />;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Clientes</h1>
        <Btn type="button" onClick={startNew}>Novo cliente</Btn>
      </div>
      {error || clientes.error ? <div className="mt-3"><Banner tone="danger">{error || clientes.error}</Banner></div> : null}
      <Card className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-muted"><tr><th className="px-4 py-3">Nome</th><th>CPF</th><th>Telefone</th><th>E-mail</th><th>Categoria</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {(clientes.data ?? []).map((c) => (
              <tr key={c.codigo} className={`border-t border-line ${c.status === 1 ? "" : "opacity-60"}`}>
                <td className="px-4 py-3">{c.nome}</td>
                <td>{c.cpf}</td>
                <td>{c.fone}</td>
                <td>{c.email}</td>
                <td>{c.categoriaCliente?.descricao}</td>
                <td><Pill tone={c.status === 1 ? "ok" : "muted"}>{c.status === 1 ? "Ativo" : "Inativo"}</Pill></td>
                <td className="space-x-3 pr-4 text-right">
                  <button type="button" className="text-accent" onClick={() => startEdit(c)}>Editar</button>
                  <button type="button" className={c.status === 1 ? "text-danger" : "text-ok"} onClick={() => void alternarStatus(c)}>{c.status === 1 ? "Inativar" : "Reativar"}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Modal open={open} title={edit ? "Editar cliente" : "Novo cliente"} onClose={() => setOpen(false)}>
        <form className="space-y-3" onSubmit={save}>
          <Field label="Nome"><TextInput required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} /></Field>
          <Field label="CPF"><TextInput required disabled={Boolean(edit)} value={form.cpf} onChange={(e) => setForm({ ...form, cpf: e.target.value })} /></Field>
          <Field label="Telefone"><TextInput required value={form.fone} onChange={(e) => setForm({ ...form, fone: e.target.value })} /></Field>
          <Field label="E-mail"><TextInput required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Categoria">
            <SelectInput value={form.clienteAvl} onChange={(e) => setForm({ ...form, clienteAvl: Number(e.target.value) })}>
              {(cats.data ?? []).map((c) => <option key={c.codigo} value={c.codigo}>{c.descricao}</option>)}
            </SelectInput>
          </Field>
          <Field label="Observação"><TextInput value={form.observacao} onChange={(e) => setForm({ ...form, observacao: e.target.value })} /></Field>
          <Btn type="submit" className="w-full">{edit ? "Salvar" : "Cadastrar"}</Btn>
        </form>
      </Modal>
    </div>
  );
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Field, Modal, SelectInput, Spinner, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { brl } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import type { Funcionario } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/funcionarios")({ component: FuncionariosPage });

function cargoLabel(cargo?: string) {
  return (cargo ?? "FUNCIONARIO").toUpperCase() === "ADMINISTRADOR" ? "Administrador" : "Funcionário";
}

function FuncionariosPage() {
  const lista = useApi<Funcionario[]>("/Funcionario");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    fone: "",
    email: "",
    salario: "2500",
    cargo: "FUNCIONARIO",
  });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("POST", "/Funcionario", {
        ...form,
        salario: Number(form.salario),
        status: 1,
        cargo: form.cargo,
      });
      setOpen(false);
      setForm({ nome: "", cpf: "", fone: "", email: "", salario: "2500", cargo: "FUNCIONARIO" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao cadastrar");
    }
  }

  if (lista.loading && !lista.data) return <Spinner />;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Funcionários</h1>
        <Btn type="button" onClick={() => setOpen(true)}>Novo</Btn>
      </div>
      {error ? <div className="mt-3"><Banner tone="danger">{error}</Banner></div> : null}
      <Card className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="px-4 py-3">Nome</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Cargo</th>
              <th>Salário</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {(lista.data ?? []).map((f) => (
              <tr key={f.codigo} className="border-t border-line">
                <td className="px-4 py-3">{f.nome}</td>
                <td>{f.email}</td>
                <td>{f.fone}</td>
                <td>{cargoLabel(f.cargo)}</td>
                <td>{brl(f.salario)}</td>
                <td>{f.status === 1 ? "Ativo" : "Inativo"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Modal open={open} title="Novo funcionário" onClose={() => setOpen(false)}>
        <form className="space-y-3" onSubmit={save}>
          <Field label="Nome"><TextInput required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} /></Field>
          <Field label="CPF"><TextInput required value={form.cpf} onChange={(e) => setForm({ ...form, cpf: e.target.value })} /></Field>
          <Field label="Telefone"><TextInput required value={form.fone} onChange={(e) => setForm({ ...form, fone: e.target.value })} /></Field>
          <Field label="E-mail"><TextInput required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Salário"><TextInput required type="number" min="1" step="0.01" value={form.salario} onChange={(e) => setForm({ ...form, salario: e.target.value })} /></Field>
          <Field label="Cargo">
            <SelectInput value={form.cargo} onChange={(e) => setForm({ ...form, cargo: e.target.value })}>
              <option value="FUNCIONARIO">Funcionário</option>
              <option value="ADMINISTRADOR">Administrador</option>
            </SelectInput>
          </Field>
          <Btn type="submit" className="w-full">Cadastrar</Btn>
        </form>
      </Modal>
    </div>
  );
}

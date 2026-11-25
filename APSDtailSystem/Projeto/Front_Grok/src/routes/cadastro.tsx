import { useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/aps/logo";
import { Banner, Btn, Field, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { useSession } from "@/lib/aps/session";

export const Route = createFileRoute("/cadastro")({ component: Cadastro });

function Cadastro() {
  const { login } = useSession();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: "", cpf: "", fone: "", email: "", observacao: "" });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      await api("POST", "/Cliente/sp/cadastrar", {
        nome: form.nome,
        cpf: form.cpf,
        status: 1,
        fone: form.fone,
        observacao: form.observacao || null,
        email: form.email,
        clienteAvl: 6,
      });
      await login(form.email);
      navigate({ to: "/inicio" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível cadastrar");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="min-h-screen bg-bg px-4 py-8">
      <Link to="/" aria-label="Início"><Logo /></Link>
      <form onSubmit={submit} className="mx-auto mt-10 max-w-md space-y-4">
        <h1 className="text-3xl font-semibold">Criar conta</h1>
        <p className="text-sm text-muted">O cadastro chama <span className="text-fg">POST /Cliente/sp/cadastrar</span> e grava pessoa + cliente.</p>
        <Field label="Nome completo"><TextInput required value={form.nome} onChange={set("nome")} /></Field>
        <Field label="CPF"><TextInput required value={form.cpf} onChange={set("cpf")} placeholder="000.000.000-00" /></Field>
        <Field label="Telefone"><TextInput required value={form.fone} onChange={set("fone")} placeholder="(11) 90000-0000" /></Field>
        <Field label="E-mail"><TextInput required type="email" value={form.email} onChange={set("email")} /></Field>
        <Field label="Observação"><TextInput value={form.observacao} onChange={set("observacao")} /></Field>
        {error ? <Banner tone="danger">{error}</Banner> : null}
        <Btn type="submit" className="w-full" disabled={pending}>{pending ? "Salvando…" : "Cadastrar"}</Btn>
        <p className="text-center text-sm text-muted">Já tem conta? <Link to="/entrar" className="text-accent">Entrar</Link></p>
      </form>
    </main>
  );
}

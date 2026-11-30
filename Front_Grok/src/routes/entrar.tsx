import { useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { Logo } from "@/components/aps/logo";
import { Banner, Btn, Field, TextInput } from "@/components/aps/ui";
import { maskCpf } from "@/lib/aps/masks";
import { useSession } from "@/lib/aps/session";

export const Route = createFileRoute("/entrar")({ component: Entrar });

function Entrar() {
  const { login } = useSession();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [pending, setPending] = useState(false);

  async function submit() {
    setError("");
    setInfo("");
    if (!senha.trim()) {
      setError("Informe a senha (seu CPF).");
      return;
    }
    setPending(true);
    try {
      const user = await login(email, senha);
      const next = sessionStorage.getItem("aps.next");
      sessionStorage.removeItem("aps.next");
      if (next === "/agendar" && user.role === "cliente") navigate({ to: "/agendar" });
      else navigate({ to: user.role === "funcionario" || user.role === "administrador" ? "/admin" : "/inicio" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível entrar");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-bg lg:grid-cols-2">
      <section className="flex flex-col px-6 py-8 sm:px-12">
        <Link to="/" aria-label="Início">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl font-semibold">Bem-vindo de volta!</h1>
          <p className="mt-2 text-sm text-muted">Faça login para acessar sua conta. Entre com o e-mail cadastrado. Sua senha é o seu CPF.</p>
          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            <Field label="E-mail">
              <TextInput type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" autoComplete="username" />
            </Field>
            <Field label="Senha (CPF)">
              <div className="relative">
                <TextInput type={show ? "text" : "password"} required inputMode="numeric" value={senha} onChange={(e) => setSenha(maskCpf(e.target.value))} autoComplete="current-password" placeholder="000.000.000-00" className="pr-11" />
                <button type="button" className="absolute top-1/2 right-3 -translate-y-1/2 text-muted" aria-label={show ? "Ocultar senha" : "Mostrar senha"} onClick={() => setShow((v) => !v)}>
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              <button type="button" className="mt-2 text-xs text-accent" onClick={() => setInfo("Sua senha é o seu CPF, com ou sem pontos e traço.")}>
                Esqueci minha senha
              </button>
            </Field>
            {error ? <Banner tone="danger">{error}</Banner> : null}
            {info ? <Banner>{info}</Banner> : null}
            <Btn type="submit" className="w-full" disabled={pending}>{pending ? "Entrando…" : "Entrar"}</Btn>
          </form>
          <p className="mt-6 text-center text-sm text-muted">ou continue com</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Btn variant="ghost" type="button" onClick={() => setInfo("Login social não existe no backend Spring.")}>Google</Btn>
            <Btn variant="ghost" type="button" onClick={() => setInfo("Login social não existe no backend Spring.")}>Apple</Btn>
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            Não tem uma conta? <Link to="/cadastro" className="text-accent">Cadastre-se</Link>
          </p>
        </div>
      </section>
      <aside className="relative hidden lg:block">
        <img src="/media/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/20 to-transparent" />
      </aside>
    </main>
  );
}

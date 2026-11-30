import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/aps/logo";
import { Btn } from "@/components/aps/ui";
import { useApiMode } from "@/lib/aps/hooks";
import { initials } from "@/lib/aps/format";
import { useSession } from "@/lib/aps/session";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { user, logout } = useSession();
  const mode = useApiMode();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link to="/" className="shrink-0" aria-label="APS Detail">
          <Logo />
        </Link>
        <nav className="ml-6 hidden items-center gap-6 lg:flex">
          {user?.role === "cliente" ? (
            <Link to="/inicio" className={cn("text-sm text-muted hover:text-fg", path === "/inicio" && "text-accent")}>Início</Link>
          ) : user?.role === "funcionario" ? (
            <Link to="/admin" className={cn("text-sm text-muted hover:text-fg", path.startsWith("/admin") && "text-accent")}>Início</Link>
          ) : (
            <Link to="/" className={cn("text-sm text-muted hover:text-fg", path === "/" && "text-accent")}>Início</Link>
          )}
          <Link to="/servicos" className={cn("text-sm text-muted hover:text-fg", path === "/servicos" && "text-accent")}>Serviços</Link>
          <Link to="/agendar" className={cn("text-sm text-muted hover:text-fg", path === "/agendar" && "text-accent")}>Agendamento</Link>
          <Link to="/sobre" className={cn("text-sm text-muted hover:text-fg", path === "/sobre" && "text-accent")}>Sobre</Link>
          <Link to="/contato" className={cn("text-sm text-muted hover:text-fg", path === "/contato" && "text-accent")}>Contato</Link>
        </nav>
        <div className="ml-auto hidden items-center gap-2 lg:flex">
          {mode === "demo" ? (
            <span className="rounded-full border border-line px-2 py-1 text-xs text-muted">Demonstração</span>
          ) : (
            <span className="rounded-full border border-ok/40 px-2 py-1 text-xs text-ok">API conectada</span>
          )}
          {user ? (
            <>
              {user.role === "funcionario" ? (
                <Link to="/admin" className="inline-flex items-center gap-2 rounded-full border border-line py-1 pr-3 pl-1 text-sm">
                  <span className="grid size-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold">{initials(user.nome)}</span>
                  {user.nome.split(" ")[0]}
                </Link>
              ) : (
                <Link to="/conta" className="inline-flex items-center gap-2 rounded-full border border-line py-1 pr-3 pl-1 text-sm">
                  <span className="grid size-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold">{initials(user.nome)}</span>
                  {user.nome.split(" ")[0]}
                </Link>
              )}
              <Btn variant="ghost" className="h-10" onClick={logout}>Sair</Btn>
            </>
          ) : (
            <Link to="/entrar"><Btn>Entrar</Btn></Link>
          )}
        </div>
        <button type="button" className="ml-auto rounded-lg p-2 lg:hidden" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <div className="space-y-1 border-t border-line px-4 py-3 lg:hidden">
          <Link to="/servicos" className="block rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>Serviços</Link>
          <Link to="/agendar" className="block rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>Agendamento</Link>
          <Link to="/sobre" className="block rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>Sobre</Link>
          <Link to="/contato" className="block rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>Contato</Link>
          {user?.role === "cliente" ? <Link to="/conta" className="block rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>Minha conta</Link> : null}
          {user?.role === "funcionario" ? <Link to="/admin" className="block rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>Painel</Link> : null}
          {user ? (
            <button type="button" className="block w-full rounded-xl px-3 py-3 text-left text-sm text-muted" onClick={logout}>Sair</button>
          ) : (
            <Link to="/entrar" className="block rounded-xl bg-accent px-3 py-3 text-center text-sm font-semibold text-on-accent" onClick={() => setOpen(false)}>Entrar</Link>
          )}
        </div>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p>APS Detail · Unidade Centro · Rua das Flores, 123 · São Paulo</p>
      </div>
    </footer>
  );
}

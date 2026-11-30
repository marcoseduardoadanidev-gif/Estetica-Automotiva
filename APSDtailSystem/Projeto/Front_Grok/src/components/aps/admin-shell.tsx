import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  CalendarDays,
  Car,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { Logo } from "@/components/aps/logo";
import { useApiMode } from "@/lib/aps/hooks";
import { initials } from "@/lib/aps/format";
import type { SessionUser } from "@/lib/aps/types";
import { useSession } from "@/lib/aps/session";
import { cn } from "@/lib/utils";

const ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, adminOnly: false },
  { to: "/admin/agendamentos", label: "Agendamentos", icon: CalendarDays, adminOnly: false },
  { to: "/admin/clientes", label: "Clientes", icon: Users, adminOnly: false },
  { to: "/admin/servicos", label: "Serviços", icon: Sparkles, adminOnly: false },
  { to: "/admin/veiculos", label: "Veículos", icon: Car, adminOnly: false },
  { to: "/admin/funcionarios", label: "Funcionários", icon: Wrench, adminOnly: false },
  { to: "/admin/financeiro", label: "Financeiro", icon: Wallet, adminOnly: true },
  { to: "/admin/relatorios", label: "Relatórios", icon: BarChart3, adminOnly: true },
  { to: "/admin/configuracoes", label: "Configurações", icon: Settings, adminOnly: false },
] as const;

export function AdminShell({ user, children }: { user: SessionUser; children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const mode = useApiMode();
  const { logout } = useSession();
  const active = (to: string) => (to === "/admin" ? path === "/admin" : path.startsWith(to));

  return (
    <div className="min-h-screen bg-bg text-fg lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-4 py-4">
          <Link to="/admin" aria-label="Painel APS Detail">
            <Logo />
          </Link>
          <span className="text-xs text-muted">{mode === "demo" ? "Demo" : "API"}</span>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:px-3 lg:pb-6">
          {ITEMS.filter((item) => !item.adminOnly || user.role === "administrador").map((item) => {
            const Icon = item.icon;
            const on = active(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-fg",
                  on && "bg-accent text-on-accent hover:bg-accent hover:text-on-accent",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="flex items-center justify-end gap-3 border-b border-line px-4 py-3">
          <ClipboardList className="size-4 text-muted" />
          <span className="inline-flex items-center gap-2 text-sm">
            <span className="grid size-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold">{initials(user.nome)}</span>
            <span className="hidden sm:inline">{user.nome}</span>
            <span className="hidden rounded-full bg-surface-2 px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted sm:inline">
              {user.role === "administrador" ? "Admin" : "Funcionário"}
            </span>
          </span>
          <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface hover:text-fg" onClick={logout} aria-label="Sair">
            <LogOut className="size-4" />
          </button>
        </div>
        <div className="px-4 py-5">{children}</div>
      </div>
    </div>
  );
}

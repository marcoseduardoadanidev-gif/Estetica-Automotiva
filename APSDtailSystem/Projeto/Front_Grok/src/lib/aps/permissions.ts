import type { SessionUser } from "@/lib/aps/types";

type Role = SessionUser["role"] | undefined | null;

/** Somente o administrador vê Financeiro e Relatórios. */
export const canSeeFinance = (role: Role) => role === "administrador";

/** Funcionário comum e administrador acessam o painel /admin. */
export const isStaff = (role: Role) => role === "funcionario" || role === "administrador";

/** Cliente só enxerga os próprios veículos e as respectivas ordens de serviço. */
export const isClient = (role: Role) => role === "cliente";

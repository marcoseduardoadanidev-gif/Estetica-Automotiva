import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/aps/api";
import type { Cliente, Funcionario, Pessoa, SessionUser } from "@/lib/aps/types";

const KEY = "aps.session";

type SessionValue = {
  user: SessionUser | null;
  ready: boolean;
  login: (email: string) => Promise<SessionUser>;
  logout: () => void;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw) as SessionUser);
    } catch {
      localStorage.removeItem(KEY);
    }
    setReady(true);
  }, []);

  const value = useMemo<SessionValue>(
    () => ({
      user,
      ready,
      login: async (email: string) => {
        const pessoas = await api<Pessoa[]>("GET", "/Pessoa");
        const pessoa = pessoas.find((p) => p.email.toLowerCase() === email.trim().toLowerCase());
        if (!pessoa) throw new Error("E-mail não encontrado. Cadastre-se para continuar.");
        if (pessoa.status !== 1) throw new Error("Cadastro inativo. Procure a unidade.");
        const funcs = await api<Funcionario[]>("GET", "/Funcionario");
        const isStaff = funcs.some((f) => f.codigo === pessoa.codigo);
        if (!isStaff) {
          const clientes = await api<Cliente[]>("GET", "/Cliente");
          if (!clientes.some((c) => c.codigo === pessoa.codigo)) {
            throw new Error("Este e-mail não pertence a um cliente.");
          }
        }
        const next: SessionUser = {
          codigo: pessoa.codigo,
          nome: pessoa.nome,
          email: pessoa.email,
          role: isStaff ? "funcionario" : "cliente",
        };
        localStorage.setItem(KEY, JSON.stringify(next));
        setUser(next);
        return next;
      },
      logout: () => {
        localStorage.removeItem(KEY);
        setUser(null);
      },
    }),
    [user, ready],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("Sessão indisponível");
  return ctx;
}

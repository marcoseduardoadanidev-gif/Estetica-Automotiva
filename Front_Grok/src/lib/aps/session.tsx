import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/aps/api";
import type { Cliente, Funcionario, Pessoa, SessionUser } from "@/lib/aps/types";

const KEY = "aps.session";

/** CPF sem pontuação: "111.111.111-11" e "11111111111" valem como a mesma senha. */
const onlyDigits = (value: string) => value.replace(/\D/g, "");

type SessionValue = {
  user: SessionUser | null;
  ready: boolean;
  login: (email: string, senha: string) => Promise<SessionUser>;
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
      login: async (email: string, senha: string) => {
        const pessoas = await api<Pessoa[]>("GET", "/Pessoa");
        const pessoa = pessoas.find((p) => p.email.toLowerCase() === email.trim().toLowerCase());
        // A senha de todo usuário é o próprio CPF (único no banco).
        const senhaOk = Boolean(pessoa) && onlyDigits(senha).length > 0 && onlyDigits(senha) === onlyDigits(pessoa?.cpf ?? "");
        if (!pessoa || !senhaOk) throw new Error("E-mail ou senha incorretos. A senha é o seu CPF.");
        if (pessoa.status !== 1) throw new Error("Cadastro inativo. Procure a unidade.");
        const funcs = await api<Funcionario[]>("GET", "/Funcionario");
        const staff = funcs.find((f) => f.codigo === pessoa.codigo);
        if (!staff) {
          const clientes = await api<Cliente[]>("GET", "/Cliente");
          if (!clientes.some((c) => c.codigo === pessoa.codigo)) {
            throw new Error("Este e-mail não pertence a um cliente.");
          }
        }
        const cargo = (staff?.cargo ?? "FUNCIONARIO").toString().toUpperCase();
        const role: SessionUser["role"] = !staff
          ? "cliente"
          : cargo === "ADMINISTRADOR"
            ? "administrador"
            : "funcionario";
        const next: SessionUser = {
          codigo: pessoa.codigo,
          nome: pessoa.nome,
          email: pessoa.email,
          role,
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

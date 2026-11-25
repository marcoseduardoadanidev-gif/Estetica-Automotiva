import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { api, getApiBase } from "@/lib/aps/api";
import { subscribe } from "@/lib/aps/bus";
import { useSession } from "@/lib/aps/session";

export function useTick() {
  const [n, setN] = useState(0);
  useEffect(() => subscribe(() => setN((v) => v + 1)), []);
  return n;
}

export function useApiMode() {
  const tick = useTick();
  const [mode, setMode] = useState<"demo" | "remoto">("demo");
  useEffect(() => {
    setMode(getApiBase() ? "remoto" : "demo");
  }, [tick]);
  return mode;
}

export function useApi<T>(path: string | null) {
  const tick = useTick();
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(path));

  useEffect(() => {
    if (!path) return;
    let live = true;
    setLoading(true);
    api<T>("GET", path)
      .then((d) => {
        if (!live) return;
        setData(d);
        setError(null);
      })
      .catch((e: unknown) => {
        if (!live) return;
        setError(e instanceof Error ? e.message : "Falha ao consultar a API");
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [path, tick]);

  return { data, error, loading };
}

export function useGuard(role: "cliente" | "funcionario") {
  const { user, ready } = useSession();
  const navigate = useNavigate();
  useEffect(() => {
    if (!ready) return;
    if (!user) {
      navigate({ to: "/entrar" });
      return;
    }
    if (user.role !== role) navigate({ to: role === "funcionario" ? "/inicio" : "/admin" });
  }, [ready, user, role, navigate]);
  return { user: user?.role === role ? user : null, ready };
}

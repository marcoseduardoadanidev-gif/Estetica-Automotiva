import { emit } from "@/lib/aps/bus";
import { localCall, resetLocalDb } from "@/lib/aps/engine";

const BASE_KEY = "aps.apiBase";

export function getApiBase() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(BASE_KEY)?.trim() ?? "";
}

export function setApiBase(url: string) {
  if (typeof window === "undefined") return;
  const clean = url.trim().replace(/\/$/, "");
  if (!clean) localStorage.removeItem(BASE_KEY);
  else localStorage.setItem(BASE_KEY, clean);
  emit();
}

export function apiMode() {
  return getApiBase() ? "remoto" : "demo";
}

export async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  const base = getApiBase();
  if (!base) return localCall(method, path, body) as T;

  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Não foi possível alcançar a API. Confira o endereço e o CORS do Spring.");
  }
  if (res.status === 204) return null as T;
  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text) as unknown;
    } catch {
      data = text;
    }
  }
  if (!res.ok) {
    const erro =
      data && typeof data === "object" && "erro" in data
        ? String((data as { erro: unknown }).erro)
        : `Falha ${res.status} em ${method} ${path}`;
    throw new Error(erro);
  }
  return data as T;
}

export { resetLocalDb };

import { emit } from "@/lib/aps/bus";
import { localCall, resetLocalDb } from "@/lib/aps/engine";

const BASE_KEY = "aps.apiBase";
const DEMO = "__demo__";
/** Endereço padrão do Spring. Pode ser trocado com VITE_API_URL ou em Configurações. */
const ENV_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
/** Sem VITE_API_URL, usa o mesmo endereço em que o front foi aberto (localhost ou o IP da rede) na porta 8090. */
function defaultBase() {
  return ENV_BASE || `http://${window.location.hostname}:8090`;
}

export function getApiBase() {
  if (typeof window === "undefined") return "";
  const saved = localStorage.getItem(BASE_KEY)?.trim();
  if (saved === DEMO) return "";
  return saved || defaultBase();
}

export function setApiBase(url: string) {
  if (typeof window === "undefined") return;
  const clean = url.trim().replace(/\/$/, "");
  // Vazio = o usuário escolheu a demonstração; sem escolha nenhuma, usa o Spring padrão.
  localStorage.setItem(BASE_KEY, clean || DEMO);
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
    throw new Error(`Não foi possível alcançar a API em ${base}${path}. Confira o endereço e o CORS do Spring.`);
  }
  // Em modo remoto nada avisava as telas após uma alteração: a lista ficava velha
  // (ex.: excluir duas vezes o mesmo cliente dava 404 na segunda).
  const alterou = method.toUpperCase() !== "GET";
  if (res.status === 204) {
    if (alterou) emit();
    return null as T;
  }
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
  if (alterou) emit();
  return data as T;
}

export { resetLocalDb };

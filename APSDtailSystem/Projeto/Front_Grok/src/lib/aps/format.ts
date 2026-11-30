import type { HistoricoView, OsView, PagamentoView } from "@/lib/aps/types";

export function brl(value: number | string | null | undefined) {
  const n = typeof value === "number" ? value : Number(value ?? 0);
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    Number.isFinite(n) ? n : 0,
  );
}

export function parseWhen(value: string | null | undefined) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function when(value: string | null | undefined) {
  const d = parseWhen(value);
  if (!d) return "—";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function shortDay(value: string | null | undefined) {
  const d = parseWhen(value);
  if (!d) return "—";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(d);
}

export function clock(value: string | null | undefined) {
  const d = parseWhen(value);
  if (!d) return "—";
  return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(d);
}

export function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function stamp(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:00`;
}

export function osTone(status: number | string) {
  const s = String(status);
  if (s === "3" || s === "Finalizada" || s === "Confirmado") return "ok" as const;
  if (s === "2" || s === "Em Andamento" || s === "Em andamento") return "ok" as const;
  return "warn" as const;
}

export function osText(status: number) {
  if (status === 3) return "Finalizada";
  if (status === 2) return "Em andamento";
  if (status === 1) return "Pendente";
  return "Cancelada";
}

export function agendaText(status: number) {
  if (status === 1) return "Pendente";
  if (status === 3) return "Finalizada";
  return "Confirmado";
}

export function payText(status: number | string) {
  const s = String(status);
  if (s === "2" || s.toLowerCase().includes("conclu")) return "Pago";
  if (s === "1" || s.toLowerCase().includes("aguard")) return "Pendente";
  return "Recusado";
}

export function initials(nome: string) {
  const parts = nome.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("") || "AP";
}

export function firstName(nome: string) {
  return nome.trim().split(/\s+/)[0] ?? nome;
}

const BLURBS: Record<string, string> = {
  "Lavagem Simples": "Lavagem externa completa com shampoo neutro.",
  "Lavagem Completa": "Lavagem externa e interna com acabamento.",
  "Polimento Técnico": "Correção de imperfeições e brilho profundo.",
  "Cristalização de Pintura": "Camada de proteção e reflexo espelhado.",
  "Vitrificação de Pintura": "Proteção de pintura com durabilidade.",
  "Higienização Interna": "Limpeza completa do interior do veículo.",
  "Hidratação de Bancos de Couro": "Nutrição e maciez do couro.",
  "Lavagem de Motor": "Limpeza técnica do cofre do motor.",
  "Revitalização de Plásticos": "Restaura o brilho das peças plásticas.",
  "Aplicação de Cera de Carnaúba": "Brilho quente e proteção da pintura.",
};

const ARTS: Record<string, string> = {
  "Lavagem Simples": "/media/foam.jpg",
  "Lavagem Completa": "/media/hero.jpg",
  "Polimento Técnico": "/media/polish.jpg",
  "Cristalização de Pintura": "/media/polish.jpg",
  "Vitrificação de Pintura": "/media/lights.jpg",
  "Higienização Interna": "/media/leather.jpg",
  "Hidratação de Bancos de Couro": "/media/leather.jpg",
  "Lavagem de Motor": "/media/interior.jpg",
  "Revitalização de Plásticos": "/media/lights.jpg",
  "Aplicação de Cera de Carnaúba": "/media/hero.jpg",
};

const TIMES: Record<string, string> = {
  "Lavagem Simples": "40 min",
  "Lavagem Completa": "1h 30min",
  "Polimento Técnico": "4h",
  "Cristalização de Pintura": "5h",
  "Vitrificação de Pintura": "6h",
  "Higienização Interna": "2h 30min",
  "Hidratação de Bancos de Couro": "1h 40min",
  "Lavagem de Motor": "1h",
  "Revitalização de Plásticos": "1h 20min",
  "Aplicação de Cera de Carnaúba": "1h 30min",
};

export function blurb(tipo: string) {
  return BLURBS[tipo] ?? "Cuidado técnico para deixar o carro impecável.";
}

export function serviceArt(tipo: string) {
  return ARTS[tipo] ?? "/media/sedan.jpg";
}

export function duration(tipo: string) {
  return TIMES[tipo] ?? "1h";
}

export function vehicleArt(cor: string) {
  const c = cor.toLowerCase();
  if (c.includes("branc") || c.includes("prat") || c.includes("cinz")) return "/media/white.jpg";
  return "/media/sedan.jpg";
}

export function asRows(data: unknown): unknown[] {
  return Array.isArray(data) ? data : [];
}

export function mapOsView(data: unknown): OsView[] {
  return asRows(data).map((row) => {
    if (Array.isArray(row)) {
      return {
        cliente: String(row[0] ?? ""),
        modelo: String(row[1] ?? ""),
        placa: String(row[2] ?? ""),
        entrada: String(row[3] ?? ""),
        saida: row[4] == null ? null : String(row[4]),
        situacao: String(row[5] ?? ""),
      };
    }
    const o = (row ?? {}) as Record<string, unknown>;
    return {
      cliente: String(o.Cliente ?? o.cliente ?? ""),
      modelo: String(o.modelo ?? ""),
      placa: String(o.placa ?? ""),
      entrada: String(o.entrada ?? ""),
      saida: o.saida == null ? null : String(o.saida),
      situacao: String(o.Situacao_Os ?? o.situacao ?? ""),
    };
  });
}

export function mapPagamentoView(data: unknown): PagamentoView[] {
  return asRows(data).map((row) => {
    if (Array.isArray(row)) {
      return {
        cliente: String(row[0] ?? ""),
        veiculo: String(row[1] ?? ""),
        placa: String(row[2] ?? ""),
        os: Number(row[3] ?? 0),
        tipo: String(row[4] ?? ""),
        valor: Number(row[5] ?? 0),
        data: String(row[6] ?? ""),
        situacao: String(row[7] ?? ""),
      };
    }
    const o = (row ?? {}) as Record<string, unknown>;
    return {
      cliente: String(o.Cliente ?? ""),
      veiculo: String(o.Veiculo ?? o.veiculo ?? ""),
      placa: String(o.Placa ?? o.placa ?? ""),
      os: Number(o["Código Os"] ?? o.os ?? 0),
      tipo: String(o["Tipo Pagamento"] ?? o.tipo ?? ""),
      valor: Number(o.valor ?? 0),
      data: String(o.data ?? ""),
      situacao: String(o.Situacao_PagamentoOs ?? ""),
    };
  });
}

export function mapHistorico(data: unknown): HistoricoView[] {
  return asRows(data).map((row) => {
    if (Array.isArray(row)) {
      return {
        veiculo: String(row[0] ?? ""),
        placa: String(row[1] ?? ""),
        os: Number(row[2] ?? 0),
        entrada: String(row[3] ?? ""),
        saida: row[4] == null ? null : String(row[4]),
        servico: String(row[5] ?? ""),
        situacao: String(row[6] ?? ""),
      };
    }
    const o = (row ?? {}) as Record<string, unknown>;
    return {
      veiculo: String(o["Veículo"] ?? o.veiculo ?? ""),
      placa: String(o.Placa ?? o.placa ?? ""),
      os: Number(o["N° Ordem de Serviço"] ?? 0),
      entrada: String(o.Entrada ?? ""),
      saida: o.Saida == null ? null : String(o.Saida),
      servico: String(o["serviço"] ?? o.servico ?? ""),
      situacao: String(o.SituacaoOs ?? ""),
    };
  });
}

export function scalarPair(data: unknown): number {
  const rows = asRows(data);
  const first = rows[0];
  if (Array.isArray(first)) return Number(first[1] ?? 0) || 0;
  if (first && typeof first === "object") {
    const o = first as Record<string, unknown>;
    const key = Object.keys(o).find((k) => k !== "osCod" && k !== "clienteId");
    if (key) return Number(o[key] ?? 0) || 0;
  }
  return 0;
}

export const UNIDADE = {
  nome: "APS Detail – Unidade Centro",
  endereco: "Rua das Flores, 123 - Centro",
  cidade: "São Paulo - SP",
};

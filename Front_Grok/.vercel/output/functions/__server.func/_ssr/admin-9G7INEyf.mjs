import { a as brl, h as osTone, n as agendaText, o as clock, y as sameDay } from "./api-8qGZvgNy.mjs";
import { Y as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Sparkles, i as Users, r as Wallet, w as CalendarDays } from "../_libs/lucide-react.mjs";
import { l as Spinner, r as Card, s as Pill } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-9G7INEyf.js
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const ordens = useApi("/OrdemServico");
	const clientes = useApi("/Cliente");
	const servicosOs = useApi("/ServicosOs");
	const pagamentos = useApi("/PagamentoOs");
	const loading = ordens.loading && !ordens.data;
	const today = /* @__PURE__ */ new Date();
	const doDia = (ordens.data ?? []).filter((os) => {
		const d = new Date(os.entrada);
		return !Number.isNaN(d.getTime()) && sameDay(d, today);
	});
	const faturamento = (pagamentos.data ?? []).filter((p) => p.status === 2 && p.data && sameDay(new Date(p.data), today)).reduce((s, p) => s + Number(p.valor), 0);
	const ativos = (clientes.data ?? []).filter((c) => c.status === 1).length;
	const feitos = (ordens.data ?? []).filter((o) => o.status === 3).length;
	const ranking = /* @__PURE__ */ new Map();
	for (const line of servicosOs.data ?? []) {
		const nome = line.servico?.tipo ?? "Serviço";
		ranking.set(nome, (ranking.get(nome) ?? 0) + Number(line.qtd));
	}
	const top = [...ranking.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
	const max = top[0]?.[1] ?? 1;
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold",
			children: "Dashboard"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					icon: CalendarDays,
					label: "Agendamentos hoje",
					value: String(doDia.length)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					icon: Wallet,
					label: "Faturamento hoje",
					value: brl(faturamento)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					icon: Users,
					label: "Clientes ativos",
					value: String(ativos)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
					icon: Sparkles,
					label: "Serviços realizados",
					value: String(feitos)
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Agenda do dia"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 divide-y divide-line text-sm",
						children: [doDia.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-6 text-muted",
							children: "Nenhum horário para hoje."
						}) : null, doDia.sort((a, b) => a.entrada.localeCompare(b.entrada)).map((os) => {
							const nome = os.checklist?.veiculo?.cliente?.nome ?? "Cliente";
							const placa = os.checklist?.veiculo?.placa ?? "—";
							const servico = (servicosOs.data ?? []).find((s) => s.ordemServico?.codigo === os.codigo)?.servico?.tipo ?? "Serviço";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: clock(os.entrada)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate",
											children: nome
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block truncate text-xs text-muted",
											children: [
												servico,
												" · ",
												placa
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: osTone(os.status),
										children: agendaText(os.status)
									})
								]
							}, os.codigo);
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/agendamentos",
						className: "mt-3 inline-flex h-11 items-center rounded-xl border border-line px-4 text-sm",
						children: "Ver agenda completa"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-semibold",
					children: "Serviços mais realizados"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-3",
					children: top.map(([nome, qtd]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: nome }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: qtd })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 rounded-full bg-surface-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-accent",
							style: { width: `${Math.max(8, qtd / max * 100)}%` }
						})
					})] }, nome))
				})]
			})]
		})
	] });
}
function Kpi({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex items-center gap-3 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-10 place-items-center rounded-xl bg-ok/15 text-ok",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xl font-semibold",
			children: value
		})] })]
	});
}
//#endregion
export { Dashboard as component };

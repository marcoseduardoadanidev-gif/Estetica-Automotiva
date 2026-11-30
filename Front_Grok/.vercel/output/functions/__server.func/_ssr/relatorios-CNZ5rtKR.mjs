import { i as __toESM } from "../_runtime.mjs";
import { S as shortDay, a as brl, g as parseWhen } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as SelectInput, n as Btn, r as Card } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
import { a as XAxis, c as Pie, d as Tooltip, i as YAxis, l as Cell, n as BarChart, o as Line, r as LineChart, s as Bar, t as PieChart, u as ResponsiveContainer } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/relatorios-CNZ5rtKR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function inRange(value, range) {
	const d = parseWhen(value);
	if (!d) return false;
	if (range === "tudo") return true;
	const now = /* @__PURE__ */ new Date();
	if (range === "mes") return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
	return d >= new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30);
}
function Relatorios() {
	const pagamentos = useApi("/PagamentoOs");
	const servicos = useApi("/ServicosOs");
	const ordens = useApi("/OrdemServico");
	const [range, setRange] = (0, import_react.useState)("30");
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	const pagos = (0, import_react.useMemo)(() => (pagamentos.data ?? []).filter((p) => p.status === 2 && inRange(p.data, range)), [pagamentos.data, range]);
	const total = pagos.reduce((s, p) => s + Number(p.valor), 0);
	const porDia = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of pagos) {
			const key = shortDay(p.data);
			map.set(key, (map.get(key) ?? 0) + Number(p.valor));
		}
		return [...map.entries()].map(([dia, valor]) => ({
			dia,
			valor
		}));
	}, [pagos]);
	const pizza = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const line of servicos.data ?? []) {
			if (!line.ordemServico || !inRange(line.ordemServico.entrada, range)) continue;
			const nome = line.servico?.tipo ?? "Outros";
			map.set(nome, (map.get(nome) ?? 0) + Number(line.qtd));
		}
		return [...map.entries()].map(([name, value]) => ({
			name,
			value
		})).sort((a, b) => b.value - a.value).slice(0, 5);
	}, [servicos.data, range]);
	const feitos = pizza.reduce((s, i) => s + i.value, 0);
	const barras = (0, import_react.useMemo)(() => {
		const first = /* @__PURE__ */ new Map();
		for (const os of ordens.data ?? []) {
			const id = os.checklist?.veiculo?.cliente?.codigo;
			if (!id) continue;
			const prev = first.get(id);
			if (!prev || os.entrada < prev) first.set(id, os.entrada);
		}
		const map = /* @__PURE__ */ new Map();
		for (const entrada of first.values()) {
			if (!inRange(entrada, range)) continue;
			const key = shortDay(entrada);
			map.set(key, (map.get(key) ?? 0) + 1);
		}
		return [...map.entries()].map(([dia, qtd]) => ({
			dia,
			qtd
		}));
	}, [ordens.data, range]);
	const colors = [
		"var(--color-accent)",
		"var(--color-warn)",
		"var(--color-ok)",
		"var(--color-muted)",
		"var(--color-line)"
	];
	function exportar() {
		const csv = [[
			"data",
			"valor",
			"os",
			"forma"
		], ...pagos.map((p) => [
			p.data,
			String(p.valor),
			String(p.ordemServico?.codigo ?? ""),
			p.pagamento?.tipo ?? ""
		])].map((r) => r.map((c) => `"${c.replaceAll("\"", "\"\"")}"`).join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const a = document.createElement("a");
		a.href = URL.createObjectURL(blob);
		a.download = "faturamento-aps.csv";
		a.click();
		URL.revokeObjectURL(a.href);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold",
			children: "Relatórios"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Números calculados em cima de pagamentos, serviços e ordens."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
				value: range,
				onChange: (e) => setRange(e.target.value),
				className: "w-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "30",
						children: "Últimos 30 dias"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "mes",
						children: "Este mês"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "tudo",
						children: "Tudo"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				type: "button",
				variant: "ghost",
				onClick: exportar,
				children: "Exportar"
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 grid gap-4 xl:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4 xl:col-span-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Faturamento"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Total no período"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-3xl font-semibold",
						children: brl(total)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 h-52",
						children: ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: porDia,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "dia",
										stroke: "var(--color-muted)",
										fontSize: 11,
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { hide: true }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										contentStyle: {
											background: "var(--color-surface)",
											border: "1px solid var(--color-line)",
											borderRadius: 12
										},
										formatter: (v) => brl(Number(v))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "valor",
										stroke: "var(--color-accent)",
										strokeWidth: 2,
										dot: false
									})
								]
							})
						}) : null
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Serviços realizados"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-3xl font-semibold",
						children: feitos
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-40",
						children: ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: pizza,
								dataKey: "value",
								nameKey: "name",
								innerRadius: 42,
								outerRadius: 64,
								paddingAngle: 2,
								children: pizza.map((entry, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: colors[i % colors.length] }, entry.name))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
								background: "var(--color-surface)",
								border: "1px solid var(--color-line)",
								borderRadius: 12
							} })] })
						}) : null
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1 text-xs text-muted",
						children: pizza.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex justify-between gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: item.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									item.value,
									" (",
									feitos ? Math.round(item.value / feitos * 100) : 0,
									"%)"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: colors[i]
								})
							]
						}, item.name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Clientes novos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Primeira OS no período"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-3xl font-semibold",
						children: barras.reduce((s, b) => s + b.qtd, 0)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 h-52",
						children: ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: barras,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "dia",
										stroke: "var(--color-muted)",
										fontSize: 11,
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										background: "var(--color-surface)",
										border: "1px solid var(--color-line)",
										borderRadius: 12
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "qtd",
										fill: "var(--color-accent)",
										radius: 4
									})
								]
							})
						}) : null
					})
				]
			})
		]
	})] });
}
//#endregion
export { Relatorios as component };

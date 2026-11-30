import { i as __toESM } from "../_runtime.mjs";
import { E as when, _ as payText, a as brl, p as mapPagamentoView, r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, c as SelectInput, i as Empty, l as Spinner, n as Btn, r as Card, t as Banner } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/financeiro-BspYnOPl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Financeiro() {
	const lista = useApi("/PagamentoOs");
	const view = useApi("/PagamentoOs/view/detalhados");
	const formas = useApi("/Pagamento");
	const ordens = useApi("/OrdemServico");
	const [tab, setTab] = (0, import_react.useState)("lista");
	const [error, setError] = (0, import_react.useState)("");
	const [os, setOs] = (0, import_react.useState)(0);
	const [pag, setPag] = (0, import_react.useState)(2);
	const [valor, setValor] = (0, import_react.useState)("100");
	const rows = (0, import_react.useMemo)(() => mapPagamentoView(view.data), [view.data]);
	const recebido = (lista.data ?? []).filter((p) => p.status === 2).reduce((s, p) => s + Number(p.valor), 0);
	const aberto = (lista.data ?? []).filter((p) => p.status === 1).reduce((s, p) => s + Number(p.valor), 0);
	async function baixar(item) {
		const osCod = item.ordemServico?.codigo;
		const pagCod = item.pagamento?.codigo;
		if (!osCod || !pagCod) return;
		setError("");
		try {
			await api("PUT", `/PagamentoOs/${osCod}/${pagCod}`, {
				...item,
				status: 2
			});
		} catch (e) {
			setError(e instanceof Error ? e.message : "Falha na baixa");
		}
	}
	async function lancar(e) {
		e.preventDefault();
		setError("");
		try {
			await api("POST", "/PagamentoOs", {
				valor: Number(valor),
				status: 1,
				ordemServico: { codigo: os },
				pagamento: { codigo: pag }
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao lançar");
		}
	}
	if (lista.loading && !lista.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold",
			children: "Financeiro"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Recebido"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-semibold text-ok",
					children: brl(recebido)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Em aberto"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-semibold text-warn",
					children: brl(aberto)
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: tab === "lista" ? "primary" : "ghost",
				type: "button",
				onClick: () => setTab("lista"),
				children: "Lançamentos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				variant: tab === "view" ? "primary" : "ghost",
				type: "button",
				onClick: () => setTab("view"),
				children: "View SQL"
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: error
			})
		}) : null,
		tab === "view" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4 overflow-x-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[760px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "Cliente"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Placa" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "OS" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tipo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Valor" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Situação" })
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: r.cliente
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.placa }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: ["#", r.os] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.tipo }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: brl(r.valor) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.situacao })
					]
				}, `${r.os}-${r.tipo}-${i}`)) })]
			}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { children: "Sem pagamentos na view." }) : null]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mt-4 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[680px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "OS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Forma" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Data" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Valor" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (lista.data ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: ["#", p.ordemServico?.codigo]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: p.pagamento?.tipo }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: when(p.data) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: brl(p.valor) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: payText(p.status) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "pr-4 text-right",
							children: p.status === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-accent",
								onClick: () => void baixar(p),
								children: "Dar baixa"
							}) : null
						})
					]
				}, `${p.ordemServico?.codigo}-${p.pagamento?.codigo}`)) })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4 p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-semibold",
				children: "Novo lançamento"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 grid gap-3 sm:grid-cols-4",
				onSubmit: lancar,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "OS",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
							value: os,
							onChange: (e) => setOs(Number(e.target.value)),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 0,
								children: "Selecione"
							}), (ordens.data ?? []).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: o.codigo,
								children: ["#", o.codigo]
							}, o.codigo))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Forma",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
							value: pag,
							onChange: (e) => setPag(Number(e.target.value)),
							children: (formas.data ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: f.codigo,
								children: f.tipo
							}, f.codigo))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Valor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm",
							type: "number",
							min: "0.01",
							step: "0.01",
							value: valor,
							onChange: (e) => setValor(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							type: "submit",
							className: "w-full",
							children: "Lançar"
						})
					})
				]
			})]
		})] })
	] });
}
//#endregion
export { Financeiro as component };

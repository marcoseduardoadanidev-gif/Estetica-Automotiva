import { i as __toESM } from "../_runtime.mjs";
import { E as when, d as mapHistorico, r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, c as SelectInput, i as Empty, l as Spinner, n as Btn, o as Modal, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/veiculos-Blmh-DlC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VeiculosPage() {
	const veiculos = useApi("/Veiculo");
	const clientes = useApi("/Cliente");
	const cats = useApi("/Categoria");
	const historico = useApi("/Veiculo/view/historico");
	const [tab, setTab] = (0, import_react.useState)("lista");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)({
		placa: "",
		cor: "Preto",
		modelo: "",
		veiculoCat: 1,
		veiculoCli: 0
	});
	const rows = mapHistorico(historico.data);
	async function save(e) {
		e.preventDefault();
		setError("");
		try {
			await api("POST", "/Veiculo/sp/cadastrar", {
				...form,
				status: 1
			});
			setOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao cadastrar");
		}
	}
	if (veiculos.loading && !veiculos.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Veículos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: tab === "lista" ? "primary" : "ghost",
						type: "button",
						onClick: () => setTab("lista"),
						children: "Frota"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: tab === "hist" ? "primary" : "ghost",
						type: "button",
						onClick: () => setTab("hist"),
						children: "Histórico"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "button",
						onClick: () => {
							setForm({
								placa: "",
								cor: "Preto",
								modelo: "",
								veiculoCat: cats.data?.[0]?.codigo ?? 1,
								veiculoCli: clientes.data?.[0]?.codigo ?? 0
							});
							setOpen(true);
						},
						children: "Novo"
					})
				]
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: error
			})
		}) : null,
		tab === "hist" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4 overflow-x-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[760px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "Veículo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Placa" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "OS" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Serviço" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Entrada" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Situação" })
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: r.veiculo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.placa }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: ["#", r.os] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.servico }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: when(r.entrada) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.situacao })
					]
				}, `${r.os}-${r.servico}-${i}`)) })]
			}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { children: "Sem histórico." }) : null]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mt-4 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[720px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "Placa"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Modelo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Cor" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Categoria" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Cliente" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (veiculos.data ?? []).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: v.placa
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: v.modelo }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: v.cor }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: v.categoria?.classificacao }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: v.cliente?.nome }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: v.status === 1 ? "Ativo" : "Inativo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "pr-4 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-danger",
								onClick: () => api("DELETE", `/Veiculo/${v.placa}`).catch((err) => setError(err instanceof Error ? err.message : "Falha")),
								children: "Excluir"
							})
						})
					]
				}, v.placa)) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open,
			title: "Cadastrar veículo",
			onClose: () => setOpen(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: save,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Placa",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							maxLength: 7,
							value: form.placa,
							onChange: (e) => setForm({
								...form,
								placa: e.target.value.toUpperCase()
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Modelo",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							value: form.modelo,
							onChange: (e) => setForm({
								...form,
								modelo: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Cor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							value: form.cor,
							onChange: (e) => setForm({
								...form,
								cor: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Categoria",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
							value: form.veiculoCat,
							onChange: (e) => setForm({
								...form,
								veiculoCat: Number(e.target.value)
							}),
							children: (cats.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.codigo,
								children: c.classificacao
							}, c.codigo))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Cliente",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
							value: form.veiculoCli,
							onChange: (e) => setForm({
								...form,
								veiculoCli: Number(e.target.value)
							}),
							children: (clientes.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.codigo,
								children: c.nome
							}, c.codigo))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "submit",
						className: "w-full",
						children: "Cadastrar"
					})
				]
			})
		})
	] });
}
//#endregion
export { VeiculosPage as component };

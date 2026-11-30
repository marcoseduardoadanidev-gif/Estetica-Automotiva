import { i as __toESM } from "../_runtime.mjs";
import { a as brl, b as serviceArt, r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, l as Spinner, n as Btn, o as Modal, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/servicos-C6EOsxHo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ServicosAdmin() {
	const servicos = useApi("/Servico");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [tipo, setTipo] = (0, import_react.useState)("");
	const [valor, setValor] = (0, import_react.useState)("80");
	const [error, setError] = (0, import_react.useState)("");
	async function save(e) {
		e.preventDefault();
		setError("");
		try {
			if (edit) await api("PUT", `/Servico/${edit.codigo}`, {
				tipo,
				valor: Number(valor)
			});
			else await api("POST", "/Servico", {
				tipo,
				valor: Number(valor)
			});
			setOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao salvar");
		}
	}
	if (servicos.loading && !servicos.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Serviços"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				type: "button",
				onClick: () => {
					setEdit(null);
					setTipo("");
					setValor("80");
					setOpen(true);
				},
				children: "Novo serviço"
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: error
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3",
			children: (servicos.data ?? []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: serviceArt(s.tipo),
					alt: "",
					className: "h-32 w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: s.tipo
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-accent",
						children: brl(s.valor)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-end gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-accent",
							onClick: () => {
								setEdit(s);
								setTipo(s.tipo);
								setValor(String(s.valor));
								setOpen(true);
							},
							children: "Editar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-danger",
							onClick: () => api("DELETE", `/Servico/${s.codigo}`).catch((err) => setError(err instanceof Error ? err.message : "Falha")),
							children: "Excluir"
						})]
					})]
				})]
			}, s.codigo))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open,
			title: edit ? "Editar serviço" : "Novo serviço",
			onClose: () => setOpen(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: save,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Descrição",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							value: tipo,
							onChange: (e) => setTipo(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Valor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							type: "number",
							min: "0",
							step: "0.01",
							value: valor,
							onChange: (e) => setValor(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "submit",
						className: "w-full",
						children: "Salvar"
					})
				]
			})
		})
	] });
}
//#endregion
export { ServicosAdmin as component };

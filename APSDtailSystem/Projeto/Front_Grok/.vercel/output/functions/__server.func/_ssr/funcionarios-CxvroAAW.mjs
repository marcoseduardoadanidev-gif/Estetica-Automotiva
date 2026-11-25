import { i as __toESM } from "../_runtime.mjs";
import { a as brl, r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, l as Spinner, n as Btn, o as Modal, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/funcionarios-CxvroAAW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FuncionariosPage() {
	const lista = useApi("/Funcionario");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)({
		nome: "",
		cpf: "",
		fone: "",
		email: "",
		salario: "2500"
	});
	async function save(e) {
		e.preventDefault();
		setError("");
		try {
			await api("POST", "/Funcionario", {
				...form,
				salario: Number(form.salario),
				status: 1
			});
			setOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao cadastrar");
		}
	}
	if (lista.loading && !lista.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Funcionários"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				type: "button",
				onClick: () => setOpen(true),
				children: "Novo"
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: error
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mt-4 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[680px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "Nome"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "E-mail" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Telefone" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Salário" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" })
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (lista.data ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: f.nome
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: f.email }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: f.fone }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: brl(f.salario) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: f.status === 1 ? "Ativo" : "Inativo" })
					]
				}, f.codigo)) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open,
			title: "Novo funcionário",
			onClose: () => setOpen(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: save,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Nome",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							value: form.nome,
							onChange: (e) => setForm({
								...form,
								nome: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "CPF",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							value: form.cpf,
							onChange: (e) => setForm({
								...form,
								cpf: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Telefone",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							value: form.fone,
							onChange: (e) => setForm({
								...form,
								fone: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "E-mail",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							type: "email",
							value: form.email,
							onChange: (e) => setForm({
								...form,
								email: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Salário",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							required: true,
							type: "number",
							min: "1",
							step: "0.01",
							value: form.salario,
							onChange: (e) => setForm({
								...form,
								salario: e.target.value
							})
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
export { FuncionariosPage as component };

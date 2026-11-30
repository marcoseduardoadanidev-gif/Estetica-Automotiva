import { i as __toESM } from "../_runtime.mjs";
import { r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, c as SelectInput, l as Spinner, n as Btn, o as Modal, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clientes-CaxB5WSE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	nome: "",
	cpf: "",
	fone: "",
	email: "",
	observacao: "",
	clienteAvl: 6
};
function ClientesPage() {
	const clientes = useApi("/Cliente");
	const cats = useApi("/CategoriaCliente");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(empty);
	const [error, setError] = (0, import_react.useState)("");
	function startNew() {
		setEdit(null);
		setForm(empty);
		setOpen(true);
	}
	function startEdit(c) {
		setEdit(c);
		setForm({
			nome: c.nome,
			cpf: c.cpf,
			fone: c.fone,
			email: c.email,
			observacao: c.observacao ?? "",
			clienteAvl: c.categoriaCliente?.codigo ?? 6
		});
		setOpen(true);
	}
	async function save(e) {
		e.preventDefault();
		setError("");
		try {
			if (edit) await api("PUT", `/Cliente/${edit.codigo}`, {
				...edit,
				...form,
				observacao: form.observacao || null,
				categoriaCliente: { codigo: form.clienteAvl }
			});
			else await api("POST", "/Cliente/sp/cadastrar", {
				...form,
				status: 1,
				observacao: form.observacao || null
			});
			setOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao salvar");
		}
	}
	async function remove(id) {
		setError("");
		try {
			await api("DELETE", `/Cliente/${id}`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao excluir");
		}
	}
	if (clientes.loading && !clientes.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Clientes"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				type: "button",
				onClick: startNew,
				children: "Novo cliente"
			})]
		}),
		error || clientes.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: error || clientes.error
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mt-4 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[760px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "Nome"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "CPF" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Telefone" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "E-mail" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Categoria" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (clientes.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: c.nome
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.cpf }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.fone }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.email }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.categoriaCliente?.descricao }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "space-x-3 pr-4 text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-accent",
								onClick: () => startEdit(c),
								children: "Editar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-danger",
								onClick: () => void remove(c.codigo),
								children: "Excluir"
							})]
						})
					]
				}, c.codigo)) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open,
			title: edit ? "Editar cliente" : "Novo cliente",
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
							disabled: Boolean(edit),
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
						label: "Categoria",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
							value: form.clienteAvl,
							onChange: (e) => setForm({
								...form,
								clienteAvl: Number(e.target.value)
							}),
							children: (cats.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.codigo,
								children: c.descricao
							}, c.codigo))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Observação",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: form.observacao,
							onChange: (e) => setForm({
								...form,
								observacao: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "submit",
						className: "w-full",
						children: edit ? "Salvar" : "Cadastrar"
					})
				]
			})
		})
	] });
}
//#endregion
export { ClientesPage as component };

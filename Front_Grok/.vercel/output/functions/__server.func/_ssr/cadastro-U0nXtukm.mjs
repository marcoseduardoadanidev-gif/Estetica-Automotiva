import { i as __toESM } from "../_runtime.mjs";
import { r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, n as Btn, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { n as useSession } from "./router-BUxfz4WO.mjs";
import { t as Logo } from "./logo-Bkg3UZEZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cadastro-U0nXtukm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Cadastro() {
	const { login } = useSession();
	const navigate = useNavigate();
	const [form, setForm] = (0, import_react.useState)({
		nome: "",
		cpf: "",
		fone: "",
		email: "",
		observacao: ""
	});
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const set = (key) => (e) => setForm((f) => ({
		...f,
		[key]: e.target.value
	}));
	async function submit(e) {
		e.preventDefault();
		setPending(true);
		setError("");
		try {
			await api("POST", "/Cliente/sp/cadastrar", {
				nome: form.nome,
				cpf: form.cpf,
				status: 1,
				fone: form.fone,
				observacao: form.observacao || null,
				email: form.email,
				clienteAvl: 6
			});
			await login(form.email);
			navigate({ to: "/inicio" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Não foi possível cadastrar");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-bg px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			"aria-label": "Início",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "mx-auto mt-10 max-w-md space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold",
					children: "Criar conta"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"O cadastro chama ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "POST /Cliente/sp/cadastrar"
						}),
						" e grava pessoa + cliente."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nome completo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						required: true,
						value: form.nome,
						onChange: set("nome")
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "CPF",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						required: true,
						value: form.cpf,
						onChange: set("cpf"),
						placeholder: "000.000.000-00"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Telefone",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						required: true,
						value: form.fone,
						onChange: set("fone"),
						placeholder: "(11) 90000-0000"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "E-mail",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						required: true,
						type: "email",
						value: form.email,
						onChange: set("email")
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Observação",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: form.observacao,
						onChange: set("observacao")
					})
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
					tone: "danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					type: "submit",
					className: "w-full",
					disabled: pending,
					children: pending ? "Salvando…" : "Cadastrar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-center text-sm text-muted",
					children: ["Já tem conta? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/entrar",
						className: "text-accent",
						children: "Entrar"
					})]
				})
			]
		})]
	});
}
//#endregion
export { Cadastro as component };

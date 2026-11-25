import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, Y as require_jsx_runtime, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as EyeOff, g as Eye } from "../_libs/lucide-react.mjs";
import { a as Field, n as Btn, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { n as useSession } from "./router-BUxfz4WO.mjs";
import { t as Logo } from "./logo-Bkg3UZEZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/entrar-AzjE1suK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Entrar() {
	const { login } = useSession();
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("fernanda.oliveira@gmail.com");
	const [senha, setSenha] = (0, import_react.useState)("apsdetail");
	const [show, setShow] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [info, setInfo] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	async function submit(nextEmail = email) {
		setError("");
		setInfo("");
		if (senha.trim().length < 4) {
			setError("Use uma senha com pelo menos 4 caracteres.");
			return;
		}
		setPending(true);
		try {
			const user = await login(nextEmail);
			const next = sessionStorage.getItem("aps.next");
			sessionStorage.removeItem("aps.next");
			if (next === "/agendar" && user.role === "cliente") navigate({ to: "/agendar" });
			else navigate({ to: user.role === "funcionario" ? "/admin" : "/inicio" });
		} catch (e) {
			setError(e instanceof Error ? e.message : "Não foi possível entrar");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid min-h-screen bg-bg lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "flex flex-col px-6 py-8 sm:px-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				"aria-label": "Início",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-semibold",
						children: "Bem-vindo de volta!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Faça login para acessar sua conta. A API identifica a pessoa pelo e-mail cadastrado."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-8 space-y-4",
						onSubmit: (e) => {
							e.preventDefault();
							submit();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "E-mail",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "seu@email.com",
									autoComplete: "username"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
								label: "Senha",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
										type: show ? "text" : "password",
										required: true,
										value: senha,
										onChange: (e) => setSenha(e.target.value),
										autoComplete: "current-password",
										className: "pr-11"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "absolute top-1/2 right-3 -translate-y-1/2 text-muted",
										"aria-label": show ? "Ocultar senha" : "Mostrar senha",
										onClick: () => setShow((v) => !v),
										children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-2 text-xs text-accent",
									onClick: () => setInfo("O Spring não guarda senha. Qualquer senha com 4+ caracteres libera o e-mail cadastrado."),
									children: "Esqueci minha senha"
								})]
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
								tone: "danger",
								children: error
							}) : null,
							info ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, { children: info }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								type: "submit",
								className: "w-full",
								disabled: pending,
								children: pending ? "Entrando…" : "Entrar"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-center text-sm text-muted",
						children: "ou continue com"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: "ghost",
							type: "button",
							onClick: () => setInfo("Login social não existe no backend Spring."),
							children: "Google"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: "ghost",
							type: "button",
							onClick: () => setInfo("Login social não existe no backend Spring."),
							children: "Apple"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: "soft",
							type: "button",
							onClick: () => {
								setEmail("fernanda.oliveira@gmail.com");
								setSenha("apsdetail");
								submit("fernanda.oliveira@gmail.com");
							},
							children: "Entrar como Fernanda (cliente)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: "soft",
							type: "button",
							onClick: () => {
								setEmail("carlos.silva@apsdetail.com");
								setSenha("apsdetail");
								submit("carlos.silva@apsdetail.com");
							},
							children: "Entrar como Carlos (equipe)"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-center text-sm text-muted",
						children: ["Não tem uma conta? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cadastro",
							className: "text-accent",
							children: "Cadastre-se"
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative hidden lg:block",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/hero.jpg",
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-bg via-bg/20 to-transparent" })]
		})]
	});
}
//#endregion
export { Entrar as component };

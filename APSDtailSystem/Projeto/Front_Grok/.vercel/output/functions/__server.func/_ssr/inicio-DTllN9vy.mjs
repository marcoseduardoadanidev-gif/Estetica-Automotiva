import { a as brl, b as serviceArt, c as firstName, i as blurb } from "./api-8qGZvgNy.mjs";
import { Y as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Plus } from "../_libs/lucide-react.mjs";
import { l as Spinner, n as Btn } from "./ui-DrblCXtF.mjs";
import { r as useGuard, t as useApi } from "./hooks-l37Sx4x-.mjs";
import { n as SiteHeader, t as SiteFooter } from "./chrome-CiU8yRt4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inicio-DTllN9vy.js
var import_jsx_runtime = require_jsx_runtime();
function Inicio() {
	const { user, ready } = useGuard("cliente");
	const { data } = useApi(ready && user ? "/Servico" : null);
	if (!ready || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
	});
	const top = (data ?? []).slice(0, 3);
	const rest = (data ?? []).slice(3, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-3xl font-semibold",
						children: [
							"Olá, ",
							firstName(user.nome),
							"!"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted",
						children: "Pronto para deixar seu carro impecável?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 grid gap-4 lg:grid-cols-[280px_1fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col justify-between rounded-2xl border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-semibold",
								children: "Agende seu serviço"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: "Escolha o serviço ideal para o seu veículo."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/agendar",
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, { children: ["Agendar agora ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })] })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-semibold",
								children: "Nossos serviços"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/servicos",
								className: "text-sm text-accent",
								children: "Ver todos"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-3",
							children: top.map((servico) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/agendar",
								className: "overflow-hidden rounded-2xl border border-line bg-surface",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: serviceArt(servico.tipo),
									alt: "",
									className: "h-28 w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium",
											children: servico.tipo
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 line-clamp-2 text-xs text-muted",
											children: blurb(servico.tipo)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm font-semibold text-accent",
											children: brl(servico.valor)
										})
									]
								})]
							}, servico.codigo))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 text-lg font-semibold",
							children: "Serviços em destaque"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-3",
							children: rest.map((servico) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/agendar",
								className: "rounded-2xl border border-line bg-surface p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: servico.tipo
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: blurb(servico.tipo)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 text-sm text-muted",
										children: ["A partir de ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-fg",
											children: brl(servico.valor)
										})]
									})
								]
							}, servico.codigo))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { Inicio as component };

import { a as brl, b as serviceArt, i as blurb, s as duration } from "./api-8qGZvgNy.mjs";
import { Y as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Empty, l as Spinner, t as Banner } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
import { n as SiteHeader, t as SiteFooter } from "./chrome-CiU8yRt4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/servicos-BXBPKMAF.js
var import_jsx_runtime = require_jsx_runtime();
function ServicosPage() {
	const { data, error, loading } = useApi("/Servico");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-semibold",
						children: "Nossos serviços"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Catálogo ao vivo de GET /Servico."
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
						tone: "danger",
						children: error
					}) : null,
					loading && !data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : null,
					data && data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { children: "Nenhum serviço cadastrado." }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: (data ?? []).map((servico) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "overflow-hidden rounded-2xl border border-line bg-surface",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: serviceArt(servico.tipo),
								alt: "",
								className: "h-40 w-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-medium",
										children: servico.tipo
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: blurb(servico.tipo)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-xs text-muted",
										children: ["Duração média ", duration(servico.tipo)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-accent",
											children: brl(servico.valor)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/agendar",
											className: "text-sm font-semibold text-fg",
											children: "Agendar"
										})]
									})
								]
							})]
						}, servico.codigo))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { ServicosPage as component };

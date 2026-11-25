import { Y as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Btn } from "./ui-DrblCXtF.mjs";
import { n as SiteHeader, t as SiteFooter } from "./chrome-CiU8yRt4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sobre-BJeeSHHS.js
var import_jsx_runtime = require_jsx_runtime();
function Sobre() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-4xl font-semibold",
						children: "Sobre a APS Detail"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "Estúdio de estética automotiva no Centro de São Paulo. Lavagem, higienização, polimento e vitrificação com ordem de serviço, checklist de entrada e pagamento registrados no sistema."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted",
						children: "O painel da equipe acompanha a agenda do dia, clientes, veículos, funcionários e o faturamento — os mesmos dados das views e procedures do banco."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/agendar",
						className: "mt-6 inline-block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, { children: "Agendar um horário" })
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/polish.jpg",
					alt: "Polimento de pintura escura",
					className: "h-80 w-full rounded-2xl object-cover"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { Sobre as component };

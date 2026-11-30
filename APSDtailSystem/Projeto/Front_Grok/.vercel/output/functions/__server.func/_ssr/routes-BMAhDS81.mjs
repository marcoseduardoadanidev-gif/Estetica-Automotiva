import { a as brl, b as serviceArt, i as blurb } from "./api-8qGZvgNy.mjs";
import { Y as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as BadgeCheck, c as Sparkles, l as ShieldCheck, w as CalendarDays } from "../_libs/lucide-react.mjs";
import { n as Btn } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
import { n as SiteHeader, t as SiteFooter } from "./chrome-CiU8yRt4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BMAhDS81.js
var import_jsx_runtime = require_jsx_runtime();
var PERKS = [
	{
		icon: CalendarDays,
		title: "Agendamento online",
		text: "Rápido e fácil"
	},
	{
		icon: BadgeCheck,
		title: "Profissionais qualificados",
		text: "Serviço de qualidade"
	},
	{
		icon: Sparkles,
		title: "Produtos premium",
		text: "O melhor para seu carro"
	},
	{
		icon: ShieldCheck,
		title: "Pagamento seguro",
		text: "Pix, cartão e mais"
	}
];
function Landing() {
	const { data } = useApi("/Servico");
	const destaques = (data ?? []).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-sm font-medium tracking-wide text-accent",
							children: "Estética automotiva"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "max-w-xl text-4xl leading-tight font-semibold sm:text-6xl",
							children: ["Seu carro, nossa ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent",
								children: "paixão!"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-md text-base text-muted",
							children: "Agende online e deixe seu carro com quem entende de detalhes."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/agendar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, { children: "Agendar agora" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/servicos",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									variant: "ghost",
									children: "Nossos serviços"
								})
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/sedan.jpg",
							alt: "Cupê preto com pintura espelhada na APS Detail",
							className: "h-72 w-full rounded-2xl object-cover sm:h-[28rem]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-bg via-transparent to-transparent lg:bg-gradient-to-r" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mx-auto grid max-w-6xl gap-3 px-4 pb-12 sm:grid-cols-2 lg:grid-cols-4",
					children: PERKS.map((perk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(perk.icon, { className: "size-5 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: perk.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: perk.text
						})] })]
					}, perk.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-4 pb-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-end justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-semibold",
							children: "Serviços em destaque"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/servicos",
							className: "text-sm text-accent",
							children: "Ver todos"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 md:grid-cols-3",
						children: destaques.map((servico) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/agendar",
							className: "overflow-hidden rounded-2xl border border-line bg-surface",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: serviceArt(servico.tipo),
								alt: "",
								className: "h-40 w-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: servico.tipo
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: blurb(servico.tipo)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-semibold text-accent",
										children: brl(servico.valor)
									})
								]
							})]
						}, servico.codigo))
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { Landing as component };

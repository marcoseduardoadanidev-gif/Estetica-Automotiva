import { i as __toESM } from "../_runtime.mjs";
import { u as initials } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as Menu, t as X } from "../_libs/lucide-react.mjs";
import { d as cn, n as Btn } from "./ui-DrblCXtF.mjs";
import { n as useSession } from "./router-BUxfz4WO.mjs";
import { n as useApiMode } from "./hooks-l37Sx4x-.mjs";
import { t as Logo } from "./logo-Bkg3UZEZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chrome-CiU8yRt4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SiteHeader() {
	const { user, logout } = useSession();
	const mode = useApiMode();
	const path = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-line/80 bg-bg/90 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center gap-4 px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "shrink-0",
					"aria-label": "APS Detail",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "ml-6 hidden items-center gap-6 lg:flex",
					children: [
						user?.role === "cliente" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/inicio",
							className: cn("text-sm text-muted hover:text-fg", path === "/inicio" && "text-accent"),
							children: "Início"
						}) : user?.role === "funcionario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin",
							className: cn("text-sm text-muted hover:text-fg", path.startsWith("/admin") && "text-accent"),
							children: "Início"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: cn("text-sm text-muted hover:text-fg", path === "/" && "text-accent"),
							children: "Início"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/servicos",
							className: cn("text-sm text-muted hover:text-fg", path === "/servicos" && "text-accent"),
							children: "Serviços"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/agendar",
							className: cn("text-sm text-muted hover:text-fg", path === "/agendar" && "text-accent"),
							children: "Agendamento"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/sobre",
							className: cn("text-sm text-muted hover:text-fg", path === "/sobre" && "text-accent"),
							children: "Sobre"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contato",
							className: cn("text-sm text-muted hover:text-fg", path === "/contato" && "text-accent"),
							children: "Contato"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto hidden items-center gap-2 lg:flex",
					children: [mode === "demo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-line px-2 py-1 text-xs text-muted",
						children: "Demonstração"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-ok/40 px-2 py-1 text-xs text-ok",
						children: "API conectada"
					}), user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [user.role === "funcionario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/admin",
						className: "inline-flex items-center gap-2 rounded-full border border-line py-1 pr-3 pl-1 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold",
							children: initials(user.nome)
						}), user.nome.split(" ")[0]]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/conta",
						className: "inline-flex items-center gap-2 rounded-full border border-line py-1 pr-3 pl-1 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold",
							children: initials(user.nome)
						}), user.nome.split(" ")[0]]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: "ghost",
						className: "h-10",
						onClick: logout,
						children: "Sair"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/entrar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, { children: "Entrar" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ml-auto rounded-lg p-2 lg:hidden",
					"aria-label": "Menu",
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1 border-t border-line px-4 py-3 lg:hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/servicos",
					className: "block rounded-xl px-3 py-3 text-sm",
					onClick: () => setOpen(false),
					children: "Serviços"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/agendar",
					className: "block rounded-xl px-3 py-3 text-sm",
					onClick: () => setOpen(false),
					children: "Agendamento"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/sobre",
					className: "block rounded-xl px-3 py-3 text-sm",
					onClick: () => setOpen(false),
					children: "Sobre"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contato",
					className: "block rounded-xl px-3 py-3 text-sm",
					onClick: () => setOpen(false),
					children: "Contato"
				}),
				user?.role === "cliente" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/conta",
					className: "block rounded-xl px-3 py-3 text-sm",
					onClick: () => setOpen(false),
					children: "Minha conta"
				}) : null,
				user?.role === "funcionario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin",
					className: "block rounded-xl px-3 py-3 text-sm",
					onClick: () => setOpen(false),
					children: "Painel"
				}) : null,
				user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "block w-full rounded-xl px-3 py-3 text-left text-sm text-muted",
					onClick: logout,
					children: "Sair"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/entrar",
					className: "block rounded-xl bg-accent px-3 py-3 text-center text-sm font-semibold text-on-accent",
					onClick: () => setOpen(false),
					children: "Entrar"
				})
			]
		}) : null]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "APS Detail · Unidade Centro · Rua das Flores, 123 · São Paulo" })]
		})
	});
}
//#endregion
export { SiteHeader as n, SiteFooter as t };

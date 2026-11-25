import { u as initials } from "./api-8qGZvgNy.mjs";
import { Y as require_jsx_runtime, b as Link, g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Car, S as ChartColumn, c as Sparkles, h as LayoutDashboard, i as Users, m as LogOut, n as Wrench, r as Wallet, u as Settings, v as ClipboardList, w as CalendarDays } from "../_libs/lucide-react.mjs";
import { d as cn, l as Spinner } from "./ui-DrblCXtF.mjs";
import { n as useSession } from "./router-BUxfz4WO.mjs";
import { n as useApiMode, r as useGuard } from "./hooks-l37Sx4x-.mjs";
import { t as Logo } from "./logo-Bkg3UZEZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-Wf_zWY3d.js
var import_jsx_runtime = require_jsx_runtime();
var ITEMS = [
	{
		to: "/admin",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/admin/agendamentos",
		label: "Agendamentos",
		icon: CalendarDays
	},
	{
		to: "/admin/clientes",
		label: "Clientes",
		icon: Users
	},
	{
		to: "/admin/servicos",
		label: "Serviços",
		icon: Sparkles
	},
	{
		to: "/admin/veiculos",
		label: "Veículos",
		icon: Car
	},
	{
		to: "/admin/funcionarios",
		label: "Funcionários",
		icon: Wrench
	},
	{
		to: "/admin/financeiro",
		label: "Financeiro",
		icon: Wallet
	},
	{
		to: "/admin/relatorios",
		label: "Relatórios",
		icon: ChartColumn
	},
	{
		to: "/admin/configuracoes",
		label: "Configurações",
		icon: Settings
	}
];
function AdminShell({ user, children }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	const mode = useApiMode();
	const { logout } = useSession();
	const active = (to) => to === "/admin" ? path === "/admin" : path.startsWith(to);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg lg:grid lg:grid-cols-[240px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "border-b border-line lg:border-r lg:border-b-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin",
					"aria-label": "Painel APS Detail",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: mode === "demo" ? "Demo" : "API"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex gap-2 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:px-3 lg:pb-6",
				children: ITEMS.map((item) => {
					const Icon = item.icon;
					const on = active(item.to);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						className: cn("flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-fg", on && "bg-accent text-on-accent hover:bg-accent hover:text-on-accent"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), item.label]
					}, item.to);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-end gap-3 border-b border-line px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4 text-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold",
							children: initials(user.nome)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: user.nome
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-lg p-2 text-muted hover:bg-surface hover:text-fg",
						onClick: logout,
						"aria-label": "Sair",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-5",
				children
			})]
		})]
	});
}
function AdminLayout() {
	const { user, ready } = useGuard("funcionario");
	if (!ready || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShell, {
		user,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
//#endregion
export { AdminLayout as component };

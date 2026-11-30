import { Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as cn } from "./ui-DrblCXtF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/logo-Bkg3UZEZ.js
var import_jsx_runtime = require_jsx_runtime();
function Logo({ className, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-2 text-fg", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 36 36",
			className: "h-9 w-9 shrink-0",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "36",
					height: "36",
					rx: "10",
					className: "fill-surface-2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M6 23c5-1 7-8 12-10 3 5 7 7 12 5",
					fill: "none",
					className: "stroke-accent",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 22h7l1.5 3.5H26l2.5-5",
					fill: "none",
					className: "stroke-fg",
					strokeWidth: "1.6",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "13",
					cy: "26.5",
					r: "2",
					className: "fill-accent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "25",
					cy: "26.5",
					r: "2",
					className: "fill-accent"
				})
			]
		}), compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-lg font-semibold tracking-wide",
			children: ["APS", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-accent",
				children: "DETAIL"
			})]
		})]
	});
}
//#endregion
export { Logo as t };

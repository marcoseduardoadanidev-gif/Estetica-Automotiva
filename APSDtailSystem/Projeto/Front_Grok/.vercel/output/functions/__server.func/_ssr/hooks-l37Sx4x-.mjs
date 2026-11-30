import { i as __toESM } from "../_runtime.mjs";
import { l as getApiBase, r as api, w as subscribe } from "./api-8qGZvgNy.mjs";
import { J as require_react, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useSession } from "./router-BUxfz4WO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hooks-l37Sx4x-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useTick() {
	const [n, setN] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => subscribe(() => setN((v) => v + 1)), []);
	return n;
}
function useApiMode() {
	const tick = useTick();
	const [mode, setMode] = (0, import_react.useState)("demo");
	(0, import_react.useEffect)(() => {
		setMode(getApiBase() ? "remoto" : "demo");
	}, [tick]);
	return mode;
}
function useApi(path) {
	const tick = useTick();
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(Boolean(path));
	(0, import_react.useEffect)(() => {
		if (!path) return;
		let live = true;
		setLoading(true);
		api("GET", path).then((d) => {
			if (!live) return;
			setData(d);
			setError(null);
		}).catch((e) => {
			if (!live) return;
			setError(e instanceof Error ? e.message : "Falha ao consultar a API");
		}).finally(() => {
			if (live) setLoading(false);
		});
		return () => {
			live = false;
		};
	}, [path, tick]);
	return {
		data,
		error,
		loading
	};
}
function useGuard(role) {
	const { user, ready } = useSession();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		if (!user) {
			navigate({ to: "/entrar" });
			return;
		}
		if (user.role !== role) navigate({ to: role === "funcionario" ? "/inicio" : "/admin" });
	}, [
		ready,
		user,
		role,
		navigate
	]);
	return {
		user: user?.role === role ? user : null,
		ready
	};
}
//#endregion
export { useApiMode as n, useGuard as r, useApi as t };

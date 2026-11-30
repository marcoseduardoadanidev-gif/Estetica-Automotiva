import { i as __toESM } from "../_runtime.mjs";
import { l as getApiBase, r as api, v as resetLocalDb, x as setApiBase } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, n as Btn, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/configuracoes-D6DCMzww.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GRUPOS = [
	[
		"Pessoas e clientes",
		"GET/POST /Pessoa",
		"GET /Pessoa/view/clientes",
		"GET/PUT/DELETE /Cliente/{id}",
		"POST /Cliente/sp/cadastrar",
		"GET /Cliente/fn/quantidade-os/{id}"
	],
	[
		"Veículos",
		"GET/DELETE /Veiculo/{placa}",
		"POST /Veiculo/sp/cadastrar",
		"GET /Veiculo/view/historico",
		"GET /Categoria"
	],
	[
		"Operação",
		"POST /Checklist/sp/criar",
		"GET/POST /OrdemServico",
		"PUT /OrdemServico/sp/finalizar/{id}",
		"GET /OrdemServico/view/detalhadas",
		"GET /OrdemServico/fn/calc-total/{id}",
		"POST /ServicosOs",
		"POST /ItensChecklist"
	],
	[
		"Financeiro",
		"GET /Pagamento",
		"GET/POST /PagamentoOs",
		"PUT /PagamentoOs/{os}/{pagamento}",
		"GET /PagamentoOs/view/detalhados",
		"GET /PagamentoOs/fn/total-pago/{id}"
	],
	[
		"Equipe e catálogo",
		"GET/POST /Funcionario",
		"GET/POST/PUT/DELETE /Servico",
		"GET /CategoriaCliente"
	]
];
function Config() {
	const [url, setUrl] = (0, import_react.useState)("");
	const [msg, setMsg] = (0, import_react.useState)("");
	const [tone, setTone] = (0, import_react.useState)("ok");
	(0, import_react.useEffect)(() => setUrl(getApiBase()), []);
	async function testar() {
		setApiBase(url);
		setMsg("");
		try {
			const lista = await api("GET", "/Servico");
			setTone("ok");
			setMsg(url.trim() ? `Spring respondeu com ${lista.length} serviços.` : `Base de demonstração ativa, com ${lista.length} serviços do script SQL.`);
		} catch (e) {
			setTone("danger");
			setMsg(e instanceof Error ? e.message : "Falha ao testar");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Configurações"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Em branco, o sistema usa uma cópia local do banco APS Detail (script SQL + agenda de hoje). Para o Spring na sua máquina, informe a URL — por exemplo http://localhost:8080 — e libere CORS."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4 space-y-3 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "URL da API Spring",
						hint: "Sem barra no final. Vazio volta para a demonstração.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: url,
							placeholder: "http://localhost:8080",
							onChange: (e) => setUrl(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							type: "button",
							onClick: () => void testar(),
							children: "Testar conexão"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							type: "button",
							variant: "ghost",
							onClick: () => {
								setUrl("");
								setApiBase("");
								resetLocalDb();
								setTone("ok");
								setMsg("Demonstração restaurada com os dados do script.");
							},
							children: "Restaurar demonstração"
						})]
					}),
					msg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
						tone,
						children: msg
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3",
				children: GRUPOS.map(([titulo, ...rotas]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: titulo
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1 text-sm text-muted",
						children: rotas.map((rota) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: rota }, rota))
					})]
				}, titulo))
			})
		]
	});
}
//#endregion
export { Config as component };

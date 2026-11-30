import { i as __toESM } from "../_runtime.mjs";
import { E as when, a as brl, f as mapOsView, m as osText, r as api } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Field, c as SelectInput, i as Empty, l as Spinner, n as Btn, o as Modal, r as Card, t as Banner } from "./ui-DrblCXtF.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agendamentos-CzqohGfr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Agendamentos() {
	const ordens = useApi("/OrdemServico");
	const view = useApi("/OrdemServico/view/detalhadas");
	const linhas = useApi("/ServicosOs");
	const servicos = useApi("/Servico");
	const checks = useApi("/ItensChecklist");
	const itens = useApi("/Item");
	const [tab, setTab] = (0, import_react.useState)("lista");
	const [sel, setSel] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [servicoId, setServicoId] = (0, import_react.useState)(0);
	const rows = (0, import_react.useMemo)(() => mapOsView(view.data), [view.data]);
	async function finalizar(id) {
		setError("");
		try {
			await api("PUT", `/OrdemServico/sp/finalizar/${id}`);
			setSel(null);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Falha ao finalizar");
		}
	}
	async function addServico() {
		if (!sel || !servicoId) return;
		const servico = (servicos.data ?? []).find((s) => s.codigo === servicoId);
		if (!servico) return;
		try {
			await api("POST", "/ServicosOs", {
				qtd: 1,
				valorPraticado: servico.valor,
				servico: { codigo: servico.codigo },
				ordemServico: { codigo: sel.codigo }
			});
		} catch (e) {
			setError(e instanceof Error ? e.message : "Falha ao lançar serviço");
		}
	}
	if (ordens.loading && !ordens.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Agendamentos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: tab === "lista" ? "primary" : "ghost",
					type: "button",
					onClick: () => setTab("lista"),
					children: "Ordens"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: tab === "view" ? "primary" : "ghost",
					type: "button",
					onClick: () => setTab("view"),
					children: "View SQL"
				})]
			})]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: error
			})
		}) : null,
		ordens.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				tone: "danger",
				children: ordens.error
			})
		}) : null,
		tab === "view" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4 overflow-x-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[720px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "Cliente"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Veículo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Placa" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Entrada" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Situação" })
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: row.cliente
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.modelo }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.placa }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: when(row.entrada) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.situacao })
					]
				}, `${row.placa}-${row.entrada}-${i}`)) })]
			}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { children: "A view vw_OrdemServicoDetalhadas não retornou linhas." }) : null]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mt-4 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[720px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: "OS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Cliente" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Veículo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Entrada" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (ordens.data ?? []).map((os) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: ["#", os.codigo]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: os.checklist?.veiculo?.cliente?.nome }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
							os.checklist?.veiculo?.placa,
							" · ",
							os.checklist?.veiculo?.modelo
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: when(os.entrada) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: osText(os.status) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "pr-4 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-accent",
								onClick: () => setSel(os),
								children: "Abrir"
							})
						})
					]
				}, os.codigo)) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open: Boolean(sel),
			title: sel ? `OS #${sel.codigo}` : "",
			onClose: () => setSel(null),
			children: sel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						sel.checklist?.veiculo?.cliente?.nome,
						" · ",
						sel.checklist?.veiculo?.placa
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted",
						children: [
							when(sel.entrada),
							" · ",
							osText(sel.status)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-line",
						children: (linhas.data ?? []).filter((s) => s.ordemServico?.codigo === sel.codigo).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex justify-between py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.servico?.tipo }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: brl(s.valorPraticado) })]
						}, s.servico?.codigo))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Lançar serviço",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
								value: servicoId,
								onChange: (e) => setServicoId(Number(e.target.value)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 0,
									children: "Selecione"
								}), (servicos.data ?? []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.codigo,
									children: s.tipo
								}, s.codigo))]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "button",
						variant: "ghost",
						onClick: () => void addServico(),
						children: "Adicionar à OS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "pt-2 font-semibold",
						children: "Checklist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "text-muted",
						children: (checks.data ?? []).filter((i) => i.checklist?.id === sel.checklist?.id).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							i.item?.nomeItem,
							" · ",
							i.status === 1 ? "OK" : "Avaria",
							" ",
							i.observacao ? `· ${i.observacao}` : ""
						] }, i.item?.codigo))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChecklistAdd, {
						checklistId: sel.checklist?.id ?? 0,
						itens: itens.data ?? []
					}),
					sel.status !== 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "button",
						className: "w-full",
						onClick: () => void finalizar(sel.codigo),
						children: "Finalizar OS"
					}) : null
				]
			}) : null
		})
	] });
}
function ChecklistAdd({ checklistId, itens }) {
	const [item, setItem] = (0, import_react.useState)(itens[0]?.codigo ?? 0);
	const [msg, setMsg] = (0, import_react.useState)("");
	if (!checklistId) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-wrap items-end gap-2",
		onSubmit: (e) => {
			e.preventDefault();
			setMsg("");
			api("POST", "/ItensChecklist", {
				qtd: 1,
				status: 1,
				observacao: null,
				checklist: { id: checklistId },
				item: { codigo: item }
			}).then(() => setMsg("Item incluído.")).catch((err) => setMsg(err instanceof Error ? err.message : "Falha"));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
				value: item,
				onChange: (e) => setItem(Number(e.target.value)),
				children: itens.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: i.codigo,
					children: i.nomeItem
				}, i.codigo))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				type: "submit",
				variant: "ghost",
				children: "Item OK"
			}),
			msg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted",
				children: msg
			}) : null
		]
	});
}
//#endregion
export { Agendamentos as component };

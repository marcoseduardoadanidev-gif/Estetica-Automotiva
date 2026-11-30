import { i as __toESM } from "../_runtime.mjs";
import { E as when, T as vehicleArt, a as brl, h as osTone, n as agendaText, r as api, u as initials } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Plus, f as Pencil, s as Trash2 } from "../_libs/lucide-react.mjs";
import { a as Field, c as SelectInput, i as Empty, l as Spinner, n as Btn, o as Modal, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { r as useGuard, t as useApi } from "./hooks-l37Sx4x-.mjs";
import { n as SiteHeader } from "./chrome-CiU8yRt4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conta-BTa7BXWx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Conta() {
	const { user, ready } = useGuard("cliente");
	const cliente = useApi(user ? `/Cliente/${user.codigo}` : null);
	const veiculos = useApi("/Veiculo");
	const ordens = useApi("/OrdemServico");
	const itens = useApi("/ServicosOs");
	const cats = useApi("/Categoria");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)({
		placa: "",
		modelo: "",
		cor: "Preto",
		cat: 1
	});
	const [error, setError] = (0, import_react.useState)("");
	const [fone, setFone] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)("");
	const meus = (0, import_react.useMemo)(() => (veiculos.data ?? []).filter((v) => v.cliente?.codigo === user?.codigo), [veiculos.data, user]);
	const agenda = (0, import_react.useMemo)(() => {
		return (ordens.data ?? []).filter((os) => os.checklist?.veiculo?.cliente?.codigo === user?.codigo).sort((a, b) => a.entrada.localeCompare(b.entrada));
	}, [ordens.data, user]);
	async function addVehicle(e) {
		e.preventDefault();
		if (!user) return;
		setError("");
		try {
			if (edit) await api("PUT", `/Veiculo/${edit.placa}`, {
				...edit,
				modelo: form.modelo,
				cor: form.cor,
				categoria: { codigo: form.cat },
				cliente: { codigo: user.codigo }
			});
			else await api("POST", "/Veiculo/sp/cadastrar", {
				placa: form.placa,
				cor: form.cor,
				modelo: form.modelo,
				status: 1,
				veiculoCat: form.cat,
				veiculoCli: user.codigo
			});
			setOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao salvar veículo");
		}
	}
	async function remove(placa) {
		setError("");
		try {
			await api("DELETE", `/Veiculo/${placa}`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Não foi possível remover");
		}
	}
	async function saveContact() {
		if (!cliente.data) return;
		setSaved("");
		try {
			await api("PUT", `/Cliente/${cliente.data.codigo}`, {
				...cliente.data,
				fone
			});
			setSaved("Telefone atualizado.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Falha ao atualizar");
		}
	}
	if (!ready || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-14 place-items-center rounded-full bg-surface-2 text-lg font-semibold",
							children: initials(user.nome)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-semibold",
							children: user.nome
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: cliente.data?.categoriaCliente?.descricao ?? "Cliente"
						})] })]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
							tone: "danger",
							children: error
						})
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-4 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "space-y-4 p-5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									k: "CPF",
									v: cliente.data?.cpf
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-end justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Telefone",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
											value: fone || cliente.data?.fone || "",
											onChange: (e) => setFone(e.target.value)
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
										variant: "ghost",
										type: "button",
										onClick: () => void saveContact(),
										children: "Salvar"
									})]
								}),
								saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
									tone: "ok",
									children: saved
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									k: "E-mail",
									v: cliente.data?.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									k: "Observações",
									v: cliente.data?.observacao || "Nenhuma"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold",
										children: "Veículos cadastrados"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
										variant: "ghost",
										className: "h-10",
										type: "button",
										onClick: () => {
											setEdit(null);
											setForm({
												placa: "",
												modelo: "",
												cor: "Preto",
												cat: cats.data?.[0]?.codigo ?? 1
											});
											setOpen(true);
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Adicionar veículo"]
									})]
								}),
								veiculos.loading && !veiculos.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : null,
								meus.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { children: "Nenhum veículo ainda." }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "divide-y divide-line",
									children: meus.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-3 py-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: vehicleArt(v.cor),
												alt: "",
												className: "h-12 w-16 rounded-lg object-cover"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-medium",
														children: v.placa
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "truncate text-sm text-muted",
														children: v.modelo
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-muted",
														children: [
															v.cor,
															" · ",
															v.categoria?.classificacao
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Editar",
												className: "rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg",
												onClick: () => {
													setEdit(v);
													setForm({
														placa: v.placa,
														modelo: v.modelo,
														cor: v.cor,
														cat: v.categoria?.codigo ?? 1
													});
													setOpen(true);
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Remover",
												className: "rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-danger",
												onClick: () => void remove(v.placa),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
											})
										]
									}, v.placa))
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "mt-4 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Próximos agendamentos"
						}), agenda.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { children: "Nenhum agendamento." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 divide-y divide-line text-sm",
							children: agenda.map((os) => {
								const servs = (itens.data ?? []).filter((s) => s.ordemServico?.codigo === os.codigo);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex flex-wrap items-center justify-between gap-2 py-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: when(os.entrada) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1 px-2",
											children: servs.map((s) => s.servico?.tipo).filter(Boolean).join(", ") || "Serviço"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: osTone(os.status) === "ok" ? "text-ok" : "text-warn",
											children: agendaText(os.status)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted",
											children: brl(servs.reduce((s, i) => s + Number(i.valorPraticado) * Number(i.qtd), 0))
										})
									]
								}, os.codigo);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
				open,
				title: edit ? "Editar veículo" : "Adicionar veículo",
				onClose: () => setOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3",
					onSubmit: addVehicle,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Placa",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								required: true,
								disabled: Boolean(edit),
								value: form.placa,
								maxLength: 7,
								onChange: (e) => setForm({
									...form,
									placa: e.target.value.toUpperCase()
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Modelo",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								required: true,
								value: form.modelo,
								onChange: (e) => setForm({
									...form,
									modelo: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Cor",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								required: true,
								value: form.cor,
								onChange: (e) => setForm({
									...form,
									cor: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Categoria",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
								value: form.cat,
								onChange: (e) => setForm({
									...form,
									cat: Number(e.target.value)
								}),
								children: (cats.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c.codigo,
									children: c.classificacao
								}, c.codigo))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							type: "submit",
							className: "w-full",
							children: "Salvar"
						})
					]
				})
			})
		]
	});
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-right",
			children: v || "—"
		})]
	});
}
//#endregion
export { Conta as component };

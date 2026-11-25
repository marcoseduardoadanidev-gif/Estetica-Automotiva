import { i as __toESM } from "../_runtime.mjs";
import { C as stamp, a as brl, b as serviceArt, i as blurb, r as api, s as duration, t as UNIDADE } from "./api-8qGZvgNy.mjs";
import { J as require_react, Y as require_jsx_runtime, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Car, E as ArrowLeft, a as UserRound, b as ChevronLeft, w as CalendarDays, x as Check, y as ChevronRight } from "../_libs/lucide-react.mjs";
import { a as Field, c as SelectInput, d as cn, n as Btn, r as Card, t as Banner, u as TextInput } from "./ui-DrblCXtF.mjs";
import { n as useSession } from "./router-BUxfz4WO.mjs";
import { t as useApi } from "./hooks-l37Sx4x-.mjs";
import { n as SiteHeader } from "./chrome-CiU8yRt4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agendar-4fI_NcsM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WEEK = [
	"Dom",
	"Seg",
	"Ter",
	"Qua",
	"Qui",
	"Sex",
	"Sáb"
];
function startOfDay(d) {
	return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function MonthCalendar({ value, onChange }) {
	const [cursor, setCursor] = (0, import_react.useState)(new Date(value.getFullYear(), value.getMonth(), 1));
	const today = startOfDay(/* @__PURE__ */ new Date());
	const cells = (0, import_react.useMemo)(() => {
		const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
		const start = new Date(first);
		start.setDate(1 - first.getDay());
		return Array.from({ length: 42 }, (_, i) => {
			const d = new Date(start);
			d.setDate(start.getDate() + i);
			return d;
		});
	}, [cursor]);
	const label = new Intl.DateTimeFormat("pt-BR", {
		month: "long",
		year: "numeric"
	}).format(cursor);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-4 flex items-center justify-between",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg",
				"aria-label": "Mês anterior",
				onClick: () => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1)),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold capitalize",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg",
				"aria-label": "Próximo mês",
				onClick: () => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-7 gap-1 text-center text-xs text-muted",
		children: [WEEK.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "py-1",
			children: d
		}, d)), cells.map((d) => {
			const outside = d.getMonth() !== cursor.getMonth();
			const disabled = startOfDay(d) < today;
			const selected = startOfDay(d).getTime() === startOfDay(value).getTime();
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled,
				onClick: () => onChange(startOfDay(d)),
				className: cn("h-10 rounded-lg text-sm", outside && "text-muted/50", disabled && "cursor-not-allowed opacity-30", selected && "bg-accent font-semibold text-on-accent", !selected && !disabled && "hover:bg-surface-2"),
				children: d.getDate()
			}, d.toISOString());
		})]
	})] });
}
var SLOTS = [
	"08:00",
	"09:00",
	"10:00",
	"11:00",
	"13:00",
	"14:00",
	"15:00",
	"16:00",
	"17:00",
	"18:00"
];
var STEPS = [
	{
		id: 0,
		label: "Dados",
		icon: UserRound
	},
	{
		id: 1,
		label: "Serviço",
		icon: Car
	},
	{
		id: 2,
		label: "Agendamento",
		icon: CalendarDays
	},
	{
		id: 3,
		label: "Resumo",
		icon: Check
	}
];
function Agendar() {
	const { user, ready, login } = useSession();
	const navigate = useNavigate();
	const servicos = useApi("/Servico");
	const veiculos = useApi(user ? "/Veiculo" : null);
	const categorias = useApi("/Categoria");
	const [step, setStep] = (0, import_react.useState)(0);
	const [nome, setNome] = (0, import_react.useState)("");
	const [fone, setFone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [cpf, setCpf] = (0, import_react.useState)("");
	const [obs, setObs] = (0, import_react.useState)("");
	const [picked, setPicked] = (0, import_react.useState)([]);
	const [placa, setPlaca] = (0, import_react.useState)("");
	const [novo, setNovo] = (0, import_react.useState)(false);
	const [modelo, setModelo] = (0, import_react.useState)("");
	const [cor, setCor] = (0, import_react.useState)("Preto");
	const [cat, setCat] = (0, import_react.useState)(2);
	const [day, setDay] = (0, import_react.useState)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setHours(0, 0, 0, 0);
		return d;
	});
	const [hora, setHora] = (0, import_react.useState)("13:00");
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!user || user.role !== "cliente") return;
		setNome(user.nome);
		setEmail(user.email);
		api("GET", `/Cliente/${user.codigo}`).then((c) => {
			setFone(c.fone);
			setCpf(c.cpf);
			setObs(c.observacao ?? "");
		}).catch(() => void 0);
	}, [user]);
	const meus = (0, import_react.useMemo)(() => (veiculos.data ?? []).filter((v) => v.cliente?.codigo === user?.codigo && v.status === 1), [veiculos.data, user]);
	(0, import_react.useEffect)(() => {
		if (!placa && meus[0]) setPlaca(meus[0].placa);
	}, [meus, placa]);
	const chosen = (servicos.data ?? []).filter((s) => picked.includes(s.codigo));
	const total = chosen.reduce((s, item) => s + Number(item.valor), 0);
	const veiculo = meus.find((v) => v.placa === placa);
	function next() {
		setError("");
		if (step === 0) {
			if (!nome.trim() || !fone.trim() || !email.trim()) {
				setError("Informe nome, telefone e e-mail.");
				return;
			}
			if (!user && !cpf.trim()) {
				setError("Informe o CPF para criar seu cadastro.");
				return;
			}
		}
		if (step === 1) {
			if (!chosen.length) {
				setError("Escolha ao menos um serviço.");
				return;
			}
			if (!novo && !placa) {
				setError("Selecione ou cadastre um veículo.");
				return;
			}
			if (novo && (!modelo.trim() || !cor.trim())) {
				setError("Informe modelo e cor do veículo.");
				return;
			}
		}
		setStep((s) => Math.min(3, s + 1));
	}
	async function confirm() {
		setPending(true);
		setError("");
		try {
			let clienteId = user?.codigo ?? 0;
			if (!user) {
				await api("POST", "/Cliente/sp/cadastrar", {
					nome,
					cpf,
					status: 1,
					fone,
					observacao: obs || null,
					email,
					clienteAvl: 6
				});
				clienteId = (await login(email)).codigo;
			} else if (obs) {
				const atual = await api("GET", `/Cliente/${user.codigo}`);
				await api("PUT", `/Cliente/${user.codigo}`, {
					...atual,
					fone,
					observacao: obs.slice(0, 100)
				});
			}
			let placaFinal = placa;
			if (novo) {
				const limpa = placa.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
				await api("POST", "/Veiculo/sp/cadastrar", {
					placa: limpa,
					cor,
					modelo,
					status: 1,
					veiculoCat: cat,
					veiculoCli: clienteId
				});
				placaFinal = limpa;
			}
			const func = (await api("GET", "/Funcionario")).find((f) => f.status === 1);
			if (!func) throw new Error("Nenhum funcionário ativo para abrir o checklist.");
			await api("POST", "/Checklist/sp/criar", {
				veiculoCh: placaFinal,
				funcionarioCh: func.codigo
			});
			const chk = (await api("GET", "/Checklist")).filter((c) => c.veiculo?.placa === placaFinal).sort((a, b) => b.id - a.id)[0];
			if (!chk) throw new Error("Checklist não retornou da API.");
			const [hh, mm] = hora.split(":").map(Number);
			const quando = new Date(day);
			quando.setHours(hh, mm, 0, 0);
			const os = await api("POST", "/OrdemServico", {
				entrada: stamp(quando),
				saida: null,
				status: 1,
				funcionario: { codigo: func.codigo },
				checklist: { id: chk.id }
			});
			for (const servico of chosen) await api("POST", "/ServicosOs", {
				qtd: 1,
				valorPraticado: servico.valor,
				servico: { codigo: servico.codigo },
				ordemServico: { codigo: os.codigo }
			});
			await api("POST", "/PagamentoOs", {
				valor: total,
				status: 1,
				data: stamp(quando),
				ordemServico: { codigo: os.codigo },
				pagamento: { codigo: 2 }
			});
			setDone(os.codigo);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Falha ao agendar");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-6xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold",
					children: "Agende seu serviço"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Preencha seus dados e escolha a melhor data e horário."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-6 grid grid-cols-4 gap-2",
					children: STEPS.map((item, index) => {
						const Icon = item.icon;
						const on = step === index;
						const ok = step > index;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn("mx-auto grid size-10 place-items-center rounded-full border", on && "border-accent bg-accent text-on-accent", ok && "border-ok text-ok", !on && !ok && "border-line text-muted"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-2 text-xs sm:text-sm", on ? "text-fg" : "text-muted"),
								children: item.label
							})]
						}, item.label);
					})
				}),
				done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mt-6 p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-semibold",
							children: "Agendamento confirmado"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-muted",
							children: [
								"Ordem de serviço #",
								done,
								" aberta com checklist, serviços e pagamento Pix pendente."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/conta",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, { children: "Ver minha conta" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/inicio",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									variant: "ghost",
									children: "Voltar ao início"
								})
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6",
					children: [
						step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-4 text-lg font-semibold",
									children: "Seus dados"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Nome completo",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
												value: nome,
												onChange: (e) => setNome(e.target.value)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Telefone",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
												value: fone,
												onChange: (e) => setFone(e.target.value)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "E-mail",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
												type: "email",
												value: email,
												onChange: (e) => setEmail(e.target.value),
												disabled: Boolean(user)
											})
										}),
										!user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "CPF",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
												value: cpf,
												onChange: (e) => setCpf(e.target.value),
												placeholder: "000.000.000-00"
											})
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-3 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Cidade",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
													value: UNIDADE.cidade,
													readOnly: true
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Unidade",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
													value: "Centro",
													readOnly: true
												})
											})]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mb-4 text-lg font-semibold",
										children: "Resumo do serviço"
									}),
									chosen[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-3 rounded-xl border border-line p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: serviceArt(chosen[0].tipo),
												alt: "",
												className: "h-16 w-20 rounded-lg object-cover"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-medium",
													children: chosen[0].tipo
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted",
													children: blurb(chosen[0].tipo)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-accent",
												children: brl(total || chosen[0].valor)
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "O serviço escolhido aparece aqui no próximo passo."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
										className: "mt-4 space-y-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "Duração média"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: chosen[0] ? duration(chosen[0].tipo) : "—" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "Unidade"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "text-right",
													children: UNIDADE.nome
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-muted",
													children: "Endereço"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
													className: "text-right",
													children: [
														UNIDADE.endereco,
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
														UNIDADE.cidade
													]
												})]
											})
										]
									}),
									!ready ? null : !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-4 text-sm text-muted",
										children: ["Já é cliente? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-accent",
											onClick: () => {
												sessionStorage.setItem("aps.next", "/agendar");
												navigate({ to: "/entrar" });
											},
											children: "Entrar"
										})]
									}) : null
								]
							})]
						}) : null,
						step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:grid-cols-[1.4fr_1fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: (servicos.data ?? []).map((servico) => {
									const on = picked.includes(servico.codigo);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPicked((list) => on ? list.filter((id) => id !== servico.codigo) : [...list, servico.codigo]),
										className: cn("overflow-hidden rounded-2xl border text-left", on ? "border-accent" : "border-line"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: serviceArt(servico.tipo),
											alt: "",
											className: "h-28 w-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-surface p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-medium",
												children: servico.tipo
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-accent",
												children: brl(servico.valor)
											})]
										})]
									}, servico.codigo);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mb-3 font-semibold",
										children: "Veículo"
									}),
									!novo && meus.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Seus veículos",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
											value: placa,
											onChange: (e) => setPlaca(e.target.value),
											children: meus.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: v.placa,
												children: [
													v.placa,
													" · ",
													v.modelo
												]
											}, v.placa))
										})
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "mt-3 text-sm text-accent",
										onClick: () => setNovo((v) => !v),
										children: novo ? "Usar veículo cadastrado" : "+ Adicionar veículo"
									}),
									novo || !meus.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Placa",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
													value: placa,
													maxLength: 7,
													onChange: (e) => setPlaca(e.target.value.toUpperCase()),
													placeholder: "ABC1D23"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Modelo",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
													value: modelo,
													onChange: (e) => setModelo(e.target.value)
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Cor",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
													value: cor,
													onChange: (e) => setCor(e.target.value)
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Categoria",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
													value: cat,
													onChange: (e) => setCat(Number(e.target.value)),
													children: (categorias.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: c.codigo,
														children: c.classificacao
													}, c.codigo))
												})
											})
										]
									}) : null
								]
							})]
						}) : null,
						step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mb-4 font-semibold",
										children: "Escolha a data"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthCalendar, {
										value: day,
										onChange: setDay
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
										variant: "ghost",
										className: "mt-4",
										type: "button",
										onClick: () => {
											const d = /* @__PURE__ */ new Date();
											d.setHours(0, 0, 0, 0);
											setDay(d);
										},
										children: "Hoje"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-4 font-semibold",
									children: "Escolha o horário"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
									children: SLOTS.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setHora(slot),
										className: cn("h-11 rounded-xl border text-sm", hora === slot ? "border-accent bg-accent font-semibold text-on-accent" : "border-line hover:bg-surface-2"),
										children: slot
									}, slot))
								})]
							})]
						}) : null,
						step === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold",
										children: "Serviços selecionados"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 divide-y divide-line text-sm",
										children: chosen.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between py-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.tipo }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: brl(s.valor) })]
										}, s.codigo))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-5 font-semibold",
										children: "Veículo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm",
										children: novo ? modelo : veiculo?.modelo
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted",
										children: ["Placa: ", novo ? placa.toUpperCase() : placa]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted",
										children: ["Cor: ", novo ? cor : veiculo?.cor]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold",
										children: "Data e hora"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm",
										children: [
											day.toLocaleDateString("pt-BR"),
											" às ",
											hora
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-5 font-semibold",
										children: "Local"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm",
										children: [
											UNIDADE.nome,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											UNIDADE.endereco,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											UNIDADE.cidade
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-5 font-semibold",
										children: "Observações"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: obs,
										onChange: (e) => setObs(e.target.value),
										className: "mt-2 min-h-20 w-full rounded-xl border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent",
										placeholder: "Nenhuma observação informada"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex items-end justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-muted",
											children: "Total"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl font-semibold",
											children: brl(total)
										})]
									})
								]
							})]
						}) : null,
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
								tone: "danger",
								children: error
							})
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								variant: "ghost",
								type: "button",
								onClick: () => step === 0 ? navigate({ to: user ? "/inicio" : "/" }) : setStep((s) => s - 1),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Voltar"]
							}), step < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								type: "button",
								onClick: next,
								children: "Continuar"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								type: "button",
								disabled: pending,
								onClick: () => void confirm(),
								children: pending ? "Confirmando…" : "Confirmar agendamento"
							})]
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { Agendar as component };

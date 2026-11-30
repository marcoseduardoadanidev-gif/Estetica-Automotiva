import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Car, Check, UserRound } from "lucide-react";
import { MonthCalendar, SLOTS } from "@/components/aps/calendar";
import { SiteHeader } from "@/components/aps/chrome";
import { Banner, Btn, Card, Field, SelectInput, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { UNIDADE, blurb, brl, duration, serviceArt, stamp } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import { useSession } from "@/lib/aps/session";
import type { CategoriaVeiculo, Checklist, Cliente, Funcionario, OrdemServico, Servico, Veiculo } from "@/lib/aps/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/agendar")({ component: Agendar });

const STEPS = [
  { id: 0, label: "Dados", icon: UserRound },
  { id: 1, label: "Serviço", icon: Car },
  { id: 2, label: "Agendamento", icon: CalendarDays },
  { id: 3, label: "Resumo", icon: Check },
];

function Agendar() {
  const { user, ready, login } = useSession();
  const navigate = useNavigate();
  const servicos = useApi<Servico[]>("/Servico");
  const veiculos = useApi<Veiculo[]>(user ? "/Veiculo" : null);
  const categorias = useApi<CategoriaVeiculo[]>("/Categoria");
  const [step, setStep] = useState(0);
  const [nome, setNome] = useState("");
  const [fone, setFone] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [obs, setObs] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [placa, setPlaca] = useState("");
  const [novo, setNovo] = useState(false);
  const [modelo, setModelo] = useState("");
  const [cor, setCor] = useState("Preto");
  const [cat, setCat] = useState(2);
  const [day, setDay] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const [hora, setHora] = useState("13:00");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<number | null>(null);

  useEffect(() => {
    if (!user || user.role !== "cliente") return;
    setNome(user.nome);
    setEmail(user.email);
    api<Cliente>("GET", `/Cliente/${user.codigo}`)
      .then((c) => {
        setFone(c.fone);
        setCpf(c.cpf);
        setObs(c.observacao ?? "");
      })
      .catch(() => undefined);
  }, [user]);

  const meus = useMemo(
    () => (veiculos.data ?? []).filter((v) => v.cliente?.codigo === user?.codigo && v.status === 1),
    [veiculos.data, user],
  );
  useEffect(() => {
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
          nome, cpf, status: 1, fone, observacao: obs || null, email, clienteAvl: 6,
        });
        const session = await login(email, cpf);
        clienteId = session.codigo;
      } else if (obs) {
        const atual = await api<Cliente>("GET", `/Cliente/${user.codigo}`);
        await api("PUT", `/Cliente/${user.codigo}`, { ...atual, fone, observacao: obs.slice(0, 100) });
      }
      let placaFinal = placa;
      if (novo) {
        const limpa = placa.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
        await api("POST", "/Veiculo/sp/cadastrar", {
          placa: limpa, cor, modelo, status: 1, veiculoCat: cat, veiculoCli: clienteId,
        });
        placaFinal = limpa;
      }
      const funcs = await api<Funcionario[]>("GET", "/Funcionario");
      const func = funcs.find((f) => f.status === 1);
      if (!func) throw new Error("Nenhum funcionário ativo para abrir o checklist.");
      await api("POST", "/Checklist/sp/criar", { veiculoCh: placaFinal, funcionarioCh: func.codigo });
      const checks = await api<Checklist[]>("GET", "/Checklist");
      const chk = checks.filter((c) => c.veiculo?.placa === placaFinal).sort((a, b) => b.id - a.id)[0];
      if (!chk) throw new Error("Checklist não retornou da API.");
      const [hh, mm] = hora.split(":").map(Number);
      const quando = new Date(day);
      quando.setHours(hh, mm, 0, 0);
      const os = await api<OrdemServico>("POST", "/OrdemServico", {
        entrada: stamp(quando),
        saida: null,
        status: 1,
        funcionario: { codigo: func.codigo },
        checklist: { id: chk.id },
      });
      for (const servico of chosen) {
        await api("POST", "/ServicosOs", {
          qtd: 1,
          valorPraticado: servico.valor,
          servico: { codigo: servico.codigo },
          ordemServico: { codigo: os.codigo },
        });
      }
      await api("POST", "/PagamentoOs", {
        valor: total,
        status: 1,
        data: stamp(quando),
        ordemServico: { codigo: os.codigo },
        pagamento: { codigo: 2 },
      });
      setDone(os.codigo);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha ao agendar");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-semibold">Agende seu serviço</h1>
        <p className="mt-1 text-sm text-muted">Preencha seus dados e escolha a melhor data e horário.</p>
        <ol className="mt-6 grid grid-cols-4 gap-2">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            const on = step === index;
            const ok = step > index;
            return (
              <li key={item.label} className="text-center">
                <div className={cn("mx-auto grid size-10 place-items-center rounded-full border", on && "border-accent bg-accent text-on-accent", ok && "border-ok text-ok", !on && !ok && "border-line text-muted")}>
                  <Icon className="size-4" />
                </div>
                <p className={cn("mt-2 text-xs sm:text-sm", on ? "text-fg" : "text-muted")}>{item.label}</p>
              </li>
            );
          })}
        </ol>

        {done ? (
          <Card className="mt-6 p-6">
            <h2 className="text-2xl font-semibold">Agendamento confirmado</h2>
            <p className="mt-2 text-muted">Ordem de serviço #{done} aberta com checklist, serviços e pagamento Pix pendente.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/conta"><Btn>Ver minha conta</Btn></Link>
              <Link to="/inicio"><Btn variant="ghost">Voltar ao início</Btn></Link>
            </div>
          </Card>
        ) : (
          <div className="mt-6">
            {step === 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <Card className="p-5">
                  <h2 className="mb-4 text-lg font-semibold">Seus dados</h2>
                  <div className="space-y-3">
                    <Field label="Nome completo"><TextInput value={nome} onChange={(e) => setNome(e.target.value)} /></Field>
                    <Field label="Telefone"><TextInput value={fone} onChange={(e) => setFone(e.target.value)} /></Field>
                    <Field label="E-mail"><TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={Boolean(user)} /></Field>
                    {!user ? <Field label="CPF"><TextInput value={cpf} onChange={(e) => setCpf(e.target.value)} placeholder="000.000.000-00" /></Field> : null}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Cidade"><TextInput value={UNIDADE.cidade} readOnly /></Field>
                      <Field label="Unidade"><TextInput value="Centro" readOnly /></Field>
                    </div>
                  </div>
                </Card>
                <Card className="p-5">
                  <h2 className="mb-4 text-lg font-semibold">Resumo do serviço</h2>
                  {chosen[0] ? (
                    <div className="flex gap-3 rounded-xl border border-line p-3">
                      <img src={serviceArt(chosen[0].tipo)} alt="" className="h-16 w-20 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{chosen[0].tipo}</p>
                        <p className="text-sm text-muted">{blurb(chosen[0].tipo)}</p>
                      </div>
                      <p className="font-semibold text-accent">{brl(total || chosen[0].valor)}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted">O serviço escolhido aparece aqui no próximo passo.</p>
                  )}
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between gap-3"><dt className="text-muted">Duração média</dt><dd>{chosen[0] ? duration(chosen[0].tipo) : "—"}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-muted">Unidade</dt><dd className="text-right">{UNIDADE.nome}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-muted">Endereço</dt><dd className="text-right">{UNIDADE.endereco}<br />{UNIDADE.cidade}</dd></div>
                  </dl>
                  {!ready ? null : !user ? (
                    <p className="mt-4 text-sm text-muted">
                      Já é cliente? <button type="button" className="text-accent" onClick={() => { sessionStorage.setItem("aps.next", "/agendar"); navigate({ to: "/entrar" }); }}>Entrar</button>
                    </p>
                  ) : null}
                </Card>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                <div className="grid gap-3 sm:grid-cols-2">
                  {(servicos.data ?? []).map((servico) => {
                    const on = picked.includes(servico.codigo);
                    return (
                      <button key={servico.codigo} type="button" onClick={() => setPicked((list) => on ? list.filter((id) => id !== servico.codigo) : [...list, servico.codigo])} className={cn("overflow-hidden rounded-2xl border text-left", on ? "border-accent" : "border-line")}>
                        <img src={serviceArt(servico.tipo)} alt="" className="h-28 w-full object-cover" />
                        <div className="bg-surface p-3">
                          <p className="font-medium">{servico.tipo}</p>
                          <p className="text-sm text-accent">{brl(servico.valor)}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <Card className="p-5">
                  <h2 className="mb-3 font-semibold">Veículo</h2>
                  {!novo && meus.length ? (
                    <Field label="Seus veículos">
                      <SelectInput value={placa} onChange={(e) => setPlaca(e.target.value)}>
                        {meus.map((v) => <option key={v.placa} value={v.placa}>{v.placa} · {v.modelo}</option>)}
                      </SelectInput>
                    </Field>
                  ) : null}
                  <button type="button" className="mt-3 text-sm text-accent" onClick={() => setNovo((v) => !v)}>{novo ? "Usar veículo cadastrado" : "+ Adicionar veículo"}</button>
                  {novo || !meus.length ? (
                    <div className="mt-3 space-y-3">
                      <Field label="Placa"><TextInput value={placa} maxLength={7} onChange={(e) => setPlaca(e.target.value.toUpperCase())} placeholder="ABC1D23" /></Field>
                      <Field label="Modelo"><TextInput value={modelo} onChange={(e) => setModelo(e.target.value)} /></Field>
                      <Field label="Cor"><TextInput value={cor} onChange={(e) => setCor(e.target.value)} /></Field>
                      <Field label="Categoria">
                        <SelectInput value={cat} onChange={(e) => setCat(Number(e.target.value))}>
                          {(categorias.data ?? []).map((c) => <option key={c.codigo} value={c.codigo}>{c.classificacao}</option>)}
                        </SelectInput>
                      </Field>
                    </div>
                  ) : null}
                </Card>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <Card className="p-5">
                  <h2 className="mb-4 font-semibold">Escolha a data</h2>
                  <MonthCalendar value={day} onChange={setDay} />
                  <Btn variant="ghost" className="mt-4" type="button" onClick={() => { const d = new Date(); d.setHours(0, 0, 0, 0); setDay(d); }}>Hoje</Btn>
                </Card>
                <Card className="p-5">
                  <h2 className="mb-4 font-semibold">Escolha o horário</h2>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SLOTS.map((slot) => (
                      <button key={slot} type="button" onClick={() => setHora(slot)} className={cn("h-11 rounded-xl border text-sm", hora === slot ? "border-accent bg-accent font-semibold text-on-accent" : "border-line hover:bg-surface-2")}>
                        {slot}
                      </button>
                    ))}
                  </div>
                </Card>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <Card className="p-5">
                  <h2 className="font-semibold">Serviços selecionados</h2>
                  <ul className="mt-3 divide-y divide-line text-sm">
                    {chosen.map((s) => (
                      <li key={s.codigo} className="flex justify-between py-2"><span>{s.tipo}</span><span>{brl(s.valor)}</span></li>
                    ))}
                  </ul>
                  <h3 className="mt-5 font-semibold">Veículo</h3>
                  <p className="mt-2 text-sm">{novo ? modelo : veiculo?.modelo}</p>
                  <p className="text-sm text-muted">Placa: {novo ? placa.toUpperCase() : placa}</p>
                  <p className="text-sm text-muted">Cor: {novo ? cor : veiculo?.cor}</p>
                </Card>
                <Card className="p-5">
                  <h2 className="font-semibold">Data e hora</h2>
                  <p className="mt-2 text-sm">{day.toLocaleDateString("pt-BR")} às {hora}</p>
                  <h3 className="mt-5 font-semibold">Local</h3>
                  <p className="mt-2 text-sm">{UNIDADE.nome}<br />{UNIDADE.endereco}<br />{UNIDADE.cidade}</p>
                  <h3 className="mt-5 font-semibold">Observações</h3>
                  <textarea value={obs} onChange={(e) => setObs(e.target.value)} className="mt-2 min-h-20 w-full rounded-xl border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent" placeholder="Nenhuma observação informada" />
                  <div className="mt-4 flex items-end justify-between">
                    <span className="text-sm text-muted">Total</span>
                    <span className="text-2xl font-semibold">{brl(total)}</span>
                  </div>
                </Card>
              </div>
            ) : null}

            {error ? <div className="mt-4"><Banner tone="danger">{error}</Banner></div> : null}
            <div className="mt-6 flex items-center justify-between gap-3">
              <Btn variant="ghost" type="button" onClick={() => (step === 0 ? navigate({ to: user ? "/inicio" : "/" }) : setStep((s) => s - 1))}>
                <ArrowLeft className="size-4" /> Voltar
              </Btn>
              {step < 3 ? <Btn type="button" onClick={next}>Continuar</Btn> : <Btn type="button" disabled={pending} onClick={() => void confirm()}>{pending ? "Confirmando…" : "Confirmar agendamento"}</Btn>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

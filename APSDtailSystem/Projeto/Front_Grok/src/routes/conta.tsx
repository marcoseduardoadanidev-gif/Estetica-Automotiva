import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { SiteHeader } from "@/components/aps/chrome";
import { Banner, Btn, Card, Empty, Field, Modal, SelectInput, Spinner, TextInput } from "@/components/aps/ui";
import { api } from "@/lib/aps/api";
import { agendaText, brl, initials, osTone, vehicleArt, when } from "@/lib/aps/format";
import { useApi, useGuard } from "@/lib/aps/hooks";
import type { CategoriaVeiculo, Cliente, OrdemServico, ServicoOs, Veiculo } from "@/lib/aps/types";

export const Route = createFileRoute("/conta")({ component: Conta });

function Conta() {
  const { user, ready } = useGuard("cliente");
  const cliente = useApi<Cliente>(user ? `/Cliente/${user.codigo}` : null);
  const veiculos = useApi<Veiculo[]>(user ? "/Veiculo" : null);
  const ordens = useApi<OrdemServico[]>(user ? "/OrdemServico" : null);
  const itens = useApi<ServicoOs[]>(user ? "/ServicosOs" : null);
  const cats = useApi<CategoriaVeiculo[]>(user ? "/Categoria" : null);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Veiculo | null>(null);
  const [form, setForm] = useState({ placa: "", modelo: "", cor: "Preto", cat: 1 });
  const [error, setError] = useState("");
  const [fone, setFone] = useState("");
  const [saved, setSaved] = useState("");

  const meus = useMemo(() => (veiculos.data ?? []).filter((v) => v.cliente?.codigo === user?.codigo), [veiculos.data, user]);
  const agenda = useMemo(() => {
    return (ordens.data ?? [])
      .filter((os) => os.checklist?.veiculo?.cliente?.codigo === user?.codigo)
      .sort((a, b) => a.entrada.localeCompare(b.entrada));
  }, [ordens.data, user]);

  async function addVehicle(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError("");
    if (edit && !meus.some((v) => v.placa === edit.placa)) {
      setError("Você só pode editar os seus próprios veículos.");
      return;
    }
    try {
      if (edit) {
        await api("PUT", `/Veiculo/${edit.placa}`, { ...edit, modelo: form.modelo, cor: form.cor, categoria: { codigo: form.cat }, cliente: { codigo: user.codigo } });
      } else {
        await api("POST", "/Veiculo/sp/cadastrar", {
          placa: form.placa, cor: form.cor, modelo: form.modelo, status: 1, veiculoCat: form.cat, veiculoCli: user.codigo,
        });
      }
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao salvar veículo");
    }
  }

  async function remove(placa: string) {
    setError("");
    if (!meus.some((v) => v.placa === placa)) {
      setError("Você só pode remover os seus próprios veículos.");
      return;
    }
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
      await api("PUT", `/Cliente/${cliente.data.codigo}`, { ...cliente.data, fone });
      setSaved("Telefone atualizado.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao atualizar");
    }
  }

  if (!ready || !user) return <div className="min-h-screen bg-bg"><Spinner /></div>;

  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-full bg-surface-2 text-lg font-semibold">{initials(user.nome)}</span>
          <div>
            <h1 className="text-2xl font-semibold">{user.nome}</h1>
            <p className="text-sm text-muted">{cliente.data?.categoriaCliente?.descricao ?? "Cliente"}</p>
          </div>
        </div>
        {error ? <div className="mt-4"><Banner tone="danger">{error}</Banner></div> : null}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="space-y-4 p-5 text-sm">
            <Row k="CPF" v={cliente.data?.cpf} />
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Field label="Telefone"><TextInput value={fone || cliente.data?.fone || ""} onChange={(e) => setFone(e.target.value)} /></Field>
              <Btn variant="ghost" type="button" onClick={() => void saveContact()}>Salvar</Btn>
            </div>
            {saved ? <Banner tone="ok">{saved}</Banner> : null}
            <Row k="E-mail" v={cliente.data?.email} />
            <Row k="Observações" v={cliente.data?.observacao || "Nenhuma"} />
          </Card>
          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">Veículos cadastrados</h2>
              <Btn variant="ghost" className="h-10" type="button" onClick={() => { setEdit(null); setForm({ placa: "", modelo: "", cor: "Preto", cat: cats.data?.[0]?.codigo ?? 1 }); setOpen(true); }}>
                <Plus className="size-4" /> Adicionar veículo
              </Btn>
            </div>
            {veiculos.loading && !veiculos.data ? <Spinner /> : null}
            {meus.length === 0 ? <Empty>Nenhum veículo ainda.</Empty> : null}
            <ul className="divide-y divide-line">
              {meus.map((v) => (
                <li key={v.placa} className="flex items-center gap-3 py-3">
                  <img src={vehicleArt(v.cor)} alt="" className="h-12 w-16 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{v.placa}</p>
                    <p className="truncate text-sm text-muted">{v.modelo}</p>
                    <p className="text-xs text-muted">{v.cor} · {v.categoria?.classificacao}</p>
                  </div>
                  <button type="button" aria-label="Editar" className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg" onClick={() => { setEdit(v); setForm({ placa: v.placa, modelo: v.modelo, cor: v.cor, cat: v.categoria?.codigo ?? 1 }); setOpen(true); }}><Pencil className="size-4" /></button>
                  <button type="button" aria-label="Remover" className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-danger" onClick={() => void remove(v.placa)}><Trash2 className="size-4" /></button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Card className="mt-4 p-5">
          <h2 className="font-semibold">Próximos agendamentos</h2>
          {agenda.length === 0 ? <Empty>Nenhum agendamento.</Empty> : (
            <ul className="mt-2 divide-y divide-line text-sm">
              {agenda.map((os) => {
                const servs = (itens.data ?? []).filter((s) => s.ordemServico?.codigo === os.codigo);
                return (
                  <li key={os.codigo} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <span>{when(os.entrada)}</span>
                    <span className="flex-1 px-2">{servs.map((s) => s.servico?.tipo).filter(Boolean).join(", ") || "Serviço"}</span>
                    <span className={osTone(os.status) === "ok" ? "text-ok" : "text-warn"}>{agendaText(os.status)}</span>
                    <span className="text-muted">{brl(servs.reduce((s, i) => s + Number(i.valorPraticado) * Number(i.qtd), 0))}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </main>
      <Modal open={open} title={edit ? "Editar veículo" : "Adicionar veículo"} onClose={() => setOpen(false)}>
        <form className="space-y-3" onSubmit={addVehicle}>
          <Field label="Placa"><TextInput required disabled={Boolean(edit)} value={form.placa} maxLength={7} onChange={(e) => setForm({ ...form, placa: e.target.value.toUpperCase() })} /></Field>
          <Field label="Modelo"><TextInput required value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} /></Field>
          <Field label="Cor"><TextInput required value={form.cor} onChange={(e) => setForm({ ...form, cor: e.target.value })} /></Field>
          <Field label="Categoria">
            <SelectInput value={form.cat} onChange={(e) => setForm({ ...form, cat: Number(e.target.value) })}>
              {(cats.data ?? []).map((c) => <option key={c.codigo} value={c.codigo}>{c.classificacao}</option>)}
            </SelectInput>
          </Field>
          <Btn type="submit" className="w-full">Salvar</Btn>
        </form>
      </Modal>
    </div>
  );
}

function Row({ k, v }: { k: string; v?: string | null }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted">{k}</span>
      <span className="text-right">{v || "—"}</span>
    </div>
  );
}

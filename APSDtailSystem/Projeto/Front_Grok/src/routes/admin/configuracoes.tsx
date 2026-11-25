import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banner, Btn, Card, Field, TextInput } from "@/components/aps/ui";
import { api, getApiBase, resetLocalDb, setApiBase } from "@/lib/aps/api";
import type { Servico } from "@/lib/aps/types";

export const Route = createFileRoute("/admin/configuracoes")({ component: Config });

const GRUPOS = [
  ["Pessoas e clientes", "GET/POST /Pessoa", "GET /Pessoa/view/clientes", "GET/PUT/DELETE /Cliente/{id}", "POST /Cliente/sp/cadastrar", "GET /Cliente/fn/quantidade-os/{id}"],
  ["Veículos", "GET/DELETE /Veiculo/{placa}", "POST /Veiculo/sp/cadastrar", "GET /Veiculo/view/historico", "GET /Categoria"],
  ["Operação", "POST /Checklist/sp/criar", "GET/POST /OrdemServico", "PUT /OrdemServico/sp/finalizar/{id}", "GET /OrdemServico/view/detalhadas", "GET /OrdemServico/fn/calc-total/{id}", "POST /ServicosOs", "POST /ItensChecklist"],
  ["Financeiro", "GET /Pagamento", "GET/POST /PagamentoOs", "PUT /PagamentoOs/{os}/{pagamento}", "GET /PagamentoOs/view/detalhados", "GET /PagamentoOs/fn/total-pago/{id}"],
  ["Equipe e catálogo", "GET/POST /Funcionario", "GET/POST/PUT/DELETE /Servico", "GET /CategoriaCliente"],
];

function Config() {
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  const [tone, setTone] = useState<"ok" | "danger">("ok");

  useEffect(() => setUrl(getApiBase()), []);

  async function testar() {
    setApiBase(url);
    setMsg("");
    try {
      const lista = await api<Servico[]>("GET", "/Servico");
      setTone("ok");
      setMsg(url.trim() ? `Spring respondeu com ${lista.length} serviços.` : `Base de demonstração ativa, com ${lista.length} serviços do script SQL.`);
    } catch (e) {
      setTone("danger");
      setMsg(e instanceof Error ? e.message : "Falha ao testar");
    }
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold">Configurações</h1>
      <p className="mt-2 text-sm text-muted">
        Em branco, o sistema usa uma cópia local do banco APS Detail (script SQL + agenda de hoje).
        Para o Spring na sua máquina, informe a URL — por exemplo http://localhost:8080 — e libere CORS.
      </p>
      <Card className="mt-4 space-y-3 p-4">
        <Field label="URL da API Spring" hint="Sem barra no final. Vazio volta para a demonstração.">
          <TextInput value={url} placeholder="http://localhost:8080" onChange={(e) => setUrl(e.target.value)} />
        </Field>
        <div className="flex flex-wrap gap-2">
          <Btn type="button" onClick={() => void testar()}>Testar conexão</Btn>
          <Btn
            type="button"
            variant="ghost"
            onClick={() => {
              setUrl("");
              setApiBase("");
              resetLocalDb();
              setTone("ok");
              setMsg("Demonstração restaurada com os dados do script.");
            }}
          >
            Restaurar demonstração
          </Btn>
        </div>
        {msg ? <Banner tone={tone}>{msg}</Banner> : null}
      </Card>
      <div className="mt-4 grid gap-3">
        {GRUPOS.map(([titulo, ...rotas]) => (
          <Card key={titulo} className="p-4">
            <h2 className="font-semibold">{titulo}</h2>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {rotas.map((rota) => <li key={rota}>{rota}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

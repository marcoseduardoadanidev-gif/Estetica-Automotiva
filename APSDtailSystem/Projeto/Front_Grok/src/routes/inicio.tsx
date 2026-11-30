import { Link, createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/aps/chrome";
import { Btn, Spinner } from "@/components/aps/ui";
import { blurb, brl, firstName, serviceArt } from "@/lib/aps/format";
import { useApi, useGuard } from "@/lib/aps/hooks";
import type { Servico } from "@/lib/aps/types";

export const Route = createFileRoute("/inicio")({ component: Inicio });

function Inicio() {
  const { user, ready } = useGuard("cliente");
  const { data } = useApi<Servico[]>(ready && user ? "/Servico" : null);
  if (!ready || !user) return <div className="min-h-screen bg-bg"><Spinner /></div>;
  const top = (data ?? []).slice(0, 3);
  const rest = (data ?? []).slice(3, 6);

  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-semibold">Olá, {firstName(user.nome)}!</h1>
        <p className="mt-1 text-muted">Pronto para deixar seu carro impecável?</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[280px_1fr]">
          <article className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5">
            <div>
              <h2 className="text-xl font-semibold">Agende seu serviço</h2>
              <p className="mt-2 text-sm text-muted">Escolha o serviço ideal para o seu veículo.</p>
            </div>
            <Link to="/agendar" className="mt-6">
              <Btn>Agendar agora <Plus className="size-4" /></Btn>
            </Link>
          </article>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Nossos serviços</h2>
              <Link to="/servicos" className="text-sm text-accent">Ver todos</Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {top.map((servico) => (
                <Link key={servico.codigo} to="/agendar" className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <img src={serviceArt(servico.tipo)} alt="" className="h-28 w-full object-cover" />
                  <div className="p-3">
                    <p className="text-sm font-medium">{servico.tipo}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted">{blurb(servico.tipo)}</p>
                    <p className="mt-2 text-sm font-semibold text-accent">{brl(servico.valor)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h2 className="mb-3 text-lg font-semibold">Serviços em destaque</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {rest.map((servico) => (
              <Link key={servico.codigo} to="/agendar" className="rounded-2xl border border-line bg-surface p-4">
                <p className="font-medium">{servico.tipo}</p>
                <p className="mt-1 text-sm text-muted">{blurb(servico.tipo)}</p>
                <p className="mt-3 text-sm text-muted">A partir de <span className="font-semibold text-fg">{brl(servico.valor)}</span></p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

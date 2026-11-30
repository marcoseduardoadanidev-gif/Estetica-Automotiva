import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/aps/chrome";
import { Banner, Empty, Spinner } from "@/components/aps/ui";
import { blurb, brl, duration, serviceArt } from "@/lib/aps/format";
import { useApi } from "@/lib/aps/hooks";
import type { Servico } from "@/lib/aps/types";

export const Route = createFileRoute("/servicos")({ component: ServicosPage });

function ServicosPage() {
  const { data, error, loading } = useApi<Servico[]>("/Servico");
  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-semibold">Nossos serviços</h1>
        <p className="mt-2 text-sm text-muted">Catálogo ao vivo de GET /Servico.</p>
        {error ? <Banner tone="danger">{error}</Banner> : null}
        {loading && !data ? <Spinner /> : null}
        {data && data.length === 0 ? <Empty>Nenhum serviço cadastrado.</Empty> : null}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((servico) => (
            <article key={servico.codigo} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <img src={serviceArt(servico.tipo)} alt="" className="h-40 w-full object-cover" />
              <div className="p-4">
                <h2 className="font-medium">{servico.tipo}</h2>
                <p className="mt-1 text-sm text-muted">{blurb(servico.tipo)}</p>
                <p className="mt-2 text-xs text-muted">Duração média {duration(servico.tipo)}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold text-accent">{brl(servico.valor)}</span>
                  <Link to="/agendar" className="text-sm font-semibold text-fg">Agendar</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

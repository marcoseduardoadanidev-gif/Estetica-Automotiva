import { Link, createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, CalendarDays, ShieldCheck, Sparkles } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/aps/chrome";
import { Btn } from "@/components/aps/ui";
import { useApi } from "@/lib/aps/hooks";
import { blurb, brl, serviceArt } from "@/lib/aps/format";
import type { Servico } from "@/lib/aps/types";

export const Route = createFileRoute("/")({ component: Landing });

const PERKS = [
  { icon: CalendarDays, title: "Agendamento online", text: "Rápido e fácil" },
  { icon: BadgeCheck, title: "Profissionais qualificados", text: "Serviço de qualidade" },
  { icon: Sparkles, title: "Produtos premium", text: "O melhor para seu carro" },
  { icon: ShieldCheck, title: "Pagamento seguro", text: "Pix, cartão e mais" },
];

function Landing() {
  const { data } = useApi<Servico[]>("/Servico");
  const destaques = (data ?? []).slice(0, 3);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="mb-3 text-sm font-medium tracking-wide text-accent">Estética automotiva</p>
            <h1 className="max-w-xl text-4xl leading-tight font-semibold sm:text-6xl">
              Seu carro, nossa <span className="text-accent">paixão!</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-muted">
              Agende online e deixe seu carro com quem entende de detalhes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/agendar">
                <Btn>Agendar agora</Btn>
              </Link>
              <Link to="/servicos">
                <Btn variant="ghost">Nossos serviços</Btn>
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/media/sedan.jpg"
              alt="Cupê preto com pintura espelhada na APS Detail"
              className="h-72 w-full rounded-2xl object-cover sm:h-[28rem]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-bg via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-3 px-4 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk) => (
            <div key={perk.title} className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-4">
              <perk.icon className="size-5 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium">{perk.title}</p>
                <p className="text-xs text-muted">{perk.text}</p>
              </div>
            </div>
          ))}
        </section>
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-2xl font-semibold">Serviços em destaque</h2>
            <Link to="/servicos" className="text-sm text-accent">Ver todos</Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {destaques.map((servico) => (
              <Link key={servico.codigo} to="/agendar" className="overflow-hidden rounded-2xl border border-line bg-surface">
                <img src={serviceArt(servico.tipo)} alt="" className="h-40 w-full object-cover" />
                <div className="p-4">
                  <p className="font-medium">{servico.tipo}</p>
                  <p className="mt-1 text-sm text-muted">{blurb(servico.tipo)}</p>
                  <p className="mt-3 font-semibold text-accent">{brl(servico.valor)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

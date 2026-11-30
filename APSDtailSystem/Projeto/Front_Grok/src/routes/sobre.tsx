import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/aps/chrome";
import { Btn } from "@/components/aps/ui";

export const Route = createFileRoute("/sobre")({ component: Sobre });

function Sobre() {
  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold">Sobre a APS Detail</h1>
          <p className="mt-4 text-muted">
            Estúdio de estética automotiva no Centro de São Paulo. Lavagem, higienização, polimento e vitrificação
            com ordem de serviço, checklist de entrada e pagamento registrados no sistema.
          </p>
          <p className="mt-3 text-muted">
            O painel da equipe acompanha a agenda do dia, clientes, veículos, funcionários e o faturamento —
            os mesmos dados das views e procedures do banco.
          </p>
          <Link to="/agendar" className="mt-6 inline-block"><Btn>Agendar um horário</Btn></Link>
        </div>
        <img src="/media/polish.jpg" alt="Polimento de pintura escura" className="h-80 w-full rounded-2xl object-cover" />
      </main>
      <SiteFooter />
    </div>
  );
}

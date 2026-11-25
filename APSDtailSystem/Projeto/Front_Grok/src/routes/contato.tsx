import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/aps/chrome";
import { Banner, Btn, Field, TextInput } from "@/components/aps/ui";
import { UNIDADE } from "@/lib/aps/format";

export const Route = createFileRoute("/contato")({ component: Contato });

function Contato() {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-bg">
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold">Contato</h1>
          <p className="mt-4 text-muted">{UNIDADE.nome}</p>
          <p className="text-muted">{UNIDADE.endereco}</p>
          <p className="text-muted">{UNIDADE.cidade}</p>
          <p className="mt-4 text-muted">Segunda a sábado, 8h às 18h.</p>
        </div>
        <form
          className="space-y-4 rounded-2xl border border-line bg-surface p-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Field label="Nome"><TextInput required name="nome" /></Field>
          <Field label="E-mail"><TextInput required type="email" name="email" /></Field>
          <Field label="Mensagem">
            <textarea required className="min-h-28 w-full rounded-xl border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent" name="mensagem" />
          </Field>
          {sent ? <Banner tone="ok">Mensagem anotada. A unidade retorna pelo e-mail informado.</Banner> : null}
          <Btn type="submit">Enviar</Btn>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}

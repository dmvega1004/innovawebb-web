import type { ResolvingMetadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { processPage } from "@/content/proceso";
import { whatsappMessages } from "@/content/whatsapp";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/proceso">, parent: ResolvingMetadata) {
  return pageMetadata({ ...processPage.metadata, path: "/proceso" }, parent);
}

export default function ProcessPage() {
  const { hero, labels, phases, commitments, cta } = processPage;

  // Tres tamaños de texto: text-5xl en el h1, text-3xl en los títulos de fase
  // y sus números, y text-lg en todo lo demás.
  return (
    <>
      {/* 1. Encabezado */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-20">
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{hero.intro}</p>
      </section>

      {/* 2. Las cuatro fases. Es una secuencia, así que va en <ol>. */}
      <ol className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        {phases.map((phase, index) => {
          const isLast = index === phases.length - 1;
          return (
            <li
              key={phase.id}
              className="grid grid-cols-[3rem_1fr] gap-x-4 sm:grid-cols-[4rem_1fr] sm:gap-x-8"
            >
              {/* Columna del número con la línea que une las fases. Es
                  decorativa: el «Fase N» visible ya da el orden en texto. */}
              <div aria-hidden="true" className="flex flex-col items-center">
                {/* Tinta sobre cian (6,95:1), nunca blanco sobre cian (2,42:1). */}
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-cyan font-display text-3xl font-bold text-brand-ink sm:size-16">
                  {index + 1}
                </span>
                {!isLast && <span className="w-0.5 flex-1 bg-brand-cyan" />}
              </div>

              <div className={isLast ? "" : "pb-16"}>
                <p className="font-display text-lg font-medium text-fg-muted">
                  {labels.phase} {index + 1}
                </p>
                <h2 id={`${phase.id}-titulo`} className="font-display text-3xl font-bold">
                  {phase.title}
                </h2>

                <h3 className="mt-6 font-display text-lg font-bold">{labels.whatHappens}</h3>
                <p className="mt-2 max-w-3xl text-lg leading-relaxed">{phase.whatHappens}</p>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {/* Lo que se entrega va destacado: es la promesa de la página,
                      que cada fase acaba en algo que se puede revisar. */}
                  <div className="rounded-lg border-t-4 border-brand-cyan bg-surface-muted p-6">
                    <h3 className="font-display text-lg font-bold">{labels.deliverable}</h3>
                    <p className="mt-2 text-lg leading-relaxed">
                      <RichTextContent text={phase.deliverable} />
                    </p>
                    {phase.deliverableNote && (
                      <p className="mt-3 text-lg leading-relaxed text-fg-muted">
                        {phase.deliverableNote}
                      </p>
                    )}
                  </div>
                  <div className="rounded-lg border border-fg/10 p-6">
                    <h3 className="font-display text-lg font-bold">{phase.note.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed">{phase.note.text}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* 3. Cierre: compromisos y llamada a la acción */}
      <section aria-labelledby="compromisos" className="bg-surface-inverse text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="compromisos" className="font-display text-3xl font-bold">
            {commitments.title}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {commitments.items.map((item) => (
              <li
                key={item}
                className="rounded-lg bg-surface-inverse-raised p-6 text-lg leading-relaxed text-brand-mist"
              >
                {item}
              </li>
            ))}
          </ul>
          {/* El cian va solo en el borde: en la banda, todo el texto va en claro. */}
          <p className="mt-10 max-w-3xl border-l-4 border-brand-cyan pl-6 text-lg font-bold leading-relaxed">
            {commitments.closing}
          </p>
          <Link
            href={cta.href}
            className="mt-10 inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display text-lg font-medium text-white hover:brightness-90"
          >
            {cta.label}
          </Link>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([getNavLink("/proceso")])} />
      <WhatsAppButton message={whatsappMessages.process} />
    </>
  );
}

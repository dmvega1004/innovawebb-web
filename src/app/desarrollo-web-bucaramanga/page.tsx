import type { ResolvingMetadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { type LocalAnswerBlock, webBucaramangaPage } from "@/content/desarrollo-web-bucaramanga";
import { whatsappMessages } from "@/content/whatsapp";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

const path = "/desarrollo-web-bucaramanga";

export function generateMetadata(
  _props: PageProps<"/desarrollo-web-bucaramanga">,
  parent: ResolvingMetadata,
) {
  return pageMetadata({ ...webBucaramangaPage.metadata, path }, parent);
}

// Cian Texto (5,05:1) para el texto; el cian de marca solo en el subrayado.
const sectionLinkClass =
  "inline-flex font-display text-lg font-medium text-fg-accent underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-fg";

// Botón secundario: mismo tamaño que el principal, pero sin relleno, para que
// el magenta siga siendo lo único que destaca.
const secondaryButtonClass =
  "inline-flex rounded-full border-2 border-fg px-6 py-3 font-display text-lg font-medium hover:bg-surface-muted";

const primaryButtonClass =
  "inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display text-lg font-medium text-white hover:brightness-90";

function Answer({ block }: { block: LocalAnswerBlock }) {
  if (block.type === "paragraph") {
    return (
      <p className="mt-4 first:mt-0">
        <RichTextContent text={block.text} />
      </p>
    );
  }
  if (block.type === "timelines") {
    // <dl>: cada plazo (dd) con el nivel al que corresponde (dt).
    return (
      <dl className="mt-4 divide-y divide-fg/10 rounded-lg border border-fg/10 first:mt-0">
        {block.items.map((item) => (
          // El plazo no se parte: a 360 px es el nombre el que pasa a dos líneas.
          <div key={item.name} className="flex justify-between gap-6 px-5 py-3">
            <dt>{item.name}</dt>
            <dd className="shrink-0 text-right font-bold">{item.timeline}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <ul className="mt-4 list-disc space-y-3 pl-6 first:mt-0 marker:text-brand-cyan">
      {block.items.map((item, index) => (
        // El índice sirve de key: la lista es fija y nunca se reordena.
        <li key={index}>
          <RichTextContent text={item} />
        </li>
      ))}
    </ul>
  );
}

export default function WebBucaramangaPage() {
  const { breadcrumb, hero, clients, questions, options, cta } = webBucaramangaPage;

  // Escala de texto: text-5xl en el h1, text-3xl en los títulos de sección y
  // text-lg en todo lo demás.
  return (
    <>
      {/* 1. Encabezado */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-8 md:pt-20">
        <p className="font-display text-lg font-medium text-fg-muted">{hero.tag}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{hero.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href={hero.primary.href} className={primaryButtonClass}>
            {hero.primary.label}
          </Link>
          {/* Enlace externo: <a>, porque next/link es solo para rutas internas. */}
          <a href={hero.whatsapp.href} className={secondaryButtonClass}>
            {hero.whatsapp.label}
          </a>
        </div>
      </section>

      {/* 2. Para quién trabajamos aquí */}
      <section aria-labelledby="para-quien" className="border-t border-fg/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="para-quien" className="max-w-3xl font-display text-3xl font-bold">
            {clients.title}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{clients.intro}</p>
          <p className="mt-8 text-lg font-bold">{clients.listIntro}</p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {clients.sectors.map((sector) => (
              <li
                key={sector.title}
                className="rounded-lg border-t-4 border-brand-cyan bg-surface-muted p-6 text-lg leading-relaxed"
              >
                <strong className="font-display">{sector.title}</strong> {sector.text}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl border-l-4 border-brand-cyan pl-6 text-lg leading-relaxed">
            {clients.closing}
          </p>
          <Link href={clients.link.href} className={`mt-8 ${sectionLinkClass}`}>
            {clients.link.label}
            <span aria-hidden="true">&nbsp;→</span>
          </Link>
        </div>
      </section>

      {/* 3. Las preguntas, el corazón de la página. La pregunta a la izquierda
          y la respuesta al lado, como en /nosotros. */}
      <section aria-labelledby="preguntas" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="preguntas" className="max-w-3xl font-display text-3xl font-bold">
            {questions.title}
          </h2>
          <div className="mt-8 divide-y divide-fg/10">
            {questions.items.map((item) => (
              <div
                key={item.id}
                id={item.id}
                // scroll-mt: si alguien enlaza una pregunta, la cabecera fija
                // (64 px) no la tapa.
                className="grid scroll-mt-16 gap-4 py-8 md:grid-cols-[18rem_1fr] md:gap-10"
              >
                <h3 className="font-display text-lg font-bold">{item.question}</h3>
                <div className="max-w-3xl text-lg leading-relaxed">
                  {item.answer.map((block, index) => (
                    // El índice sirve de key: los bloques son fijos y nunca se reordenan.
                    <Answer key={index} block={block} />
                  ))}
                  {item.link && (
                    <Link href={item.link.href} className={`mt-4 ${sectionLinkClass}`}>
                      {item.link.label}
                      <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Las cuatro opciones. La nuestra va al final y con el borde cian:
          es la única que se señala, y solo después de haber dicho las otras. */}
      <section aria-labelledby="opciones" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="opciones" className="max-w-3xl font-display text-3xl font-bold">
          {options.title}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {options.items.map((option, index) => (
            <li
              key={option.title}
              className={
                index === options.items.length - 1
                  ? "rounded-lg border border-fg/10 border-t-4 border-t-brand-cyan p-6"
                  : "rounded-lg border border-fg/10 p-6"
              }
            >
              <h3 className="font-display text-lg font-bold">{option.title}</h3>
              {option.text.map((paragraph, paragraphIndex) => (
                // El índice sirve de key: los párrafos son fijos y nunca se reordenan.
                <p key={paragraphIndex} className="mt-3 text-lg leading-relaxed">
                  <RichTextContent text={paragraph} />
                </p>
              ))}
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Cierre */}
      <section aria-labelledby="cta" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
          <h2 id="cta" className="font-display text-3xl font-bold">
            {cta.title}
          </h2>
          {cta.text.map((paragraph) => (
            <p key={paragraph} className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href={cta.primary.href} className={primaryButtonClass}>
              {cta.primary.label}
            </Link>
            <a href={cta.whatsapp.href} className={secondaryButtonClass}>
              {cta.whatsapp.label}
            </a>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ href: path, label: breadcrumb }])} />
      <WhatsAppButton message={whatsappMessages.webBucaramanga} />
    </>
  );
}

import type { ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { aboutPage, type AnswerBlock } from "@/content/nosotros";
import { whatsappMessages } from "@/content/whatsapp";
import { isPortrait } from "@/lib/image-orientation";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/nosotros">, parent: ResolvingMetadata) {
  return pageMetadata({ ...aboutPage.metadata, path: "/nosotros" }, parent);
}

function Answer({ block }: { block: AnswerBlock }) {
  if (block.type === "paragraph") {
    return (
      <p className="mt-4 first:mt-0">
        <RichTextContent text={block.text} />
      </p>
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

export default function AboutPage() {
  const { hero, team, letter, work, faq, legal, cta } = aboutPage;

  // Tres tamaños de texto: text-5xl en el h1, text-3xl en los h2 y text-lg en
  // el resto. Los datos legales van en text-sm, pero comparten pantalla con el
  // pie, que ya usa ese tamaño, y no con el h1.
  return (
    <>
      {/* 1. Encabezado */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-20">
        <p className="font-display text-lg font-medium text-fg-muted">{hero.tag}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{hero.intro}</p>
      </section>

      {/* 2. Quién hay detrás */}
      <section aria-labelledby="equipo" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <h2 id="equipo" className="font-display text-3xl font-bold">
          {team.title}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{team.intro}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {team.roles.map((role) => (
            <li key={role.title} className="rounded-lg border border-fg/10 p-6">
              <h3 className="font-display text-lg font-bold">{role.title}</h3>
              <p className="mt-2 text-lg leading-relaxed">{role.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed">{team.closing}</p>
      </section>

      {/* 3. El bloque firmado. Es el único texto del sitio en primera persona
          del singular: el fondo Bruma y el borde cian lo separan de la voz de
          la marca. Si se añade letter.portrait, la tarjeta pasa a dos columnas
          con la foto a la izquierda; sin él, el texto ocupa todo el ancho y no
          queda ningún hueco. */}
      <section aria-labelledby="carta" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <div
          className={`rounded-lg border-l-4 border-brand-cyan bg-surface-muted p-6 sm:p-10 ${
            letter.portrait ? "grid gap-8 md:grid-cols-[14rem_1fr] md:items-start" : ""
          }`}
        >
          {letter.portrait && (
            <Image
              src={letter.portrait.src}
              width={letter.portrait.width}
              height={letter.portrait.height}
              alt={letter.portrait.alt}
              sizes="(min-width: 768px) 224px, 240px"
              className="h-auto w-full max-w-60 rounded-lg"
            />
          )}
          <div className="max-w-3xl">
            <h2 id="carta" className="font-display text-3xl font-bold">
              {letter.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {letter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 text-lg">
              <span className="font-display font-bold">{letter.signature.name}</span>
              <span className="text-fg-muted"> · {letter.signature.role}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 4. Lo que hemos construido. No se usa CaseImages: aquí cada imagen
          lleva pie y enlace, y el orden del borrador pone la vertical en medio.
          En escritorio, la captura vertical ocupa una columna propia a la
          altura de las dos horizontales; en móvil se apilan en orden. */}
      <section aria-labelledby="trabajo" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <h2 id="trabajo" className="font-display text-3xl font-bold">
          {work.title}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{work.intro}</p>
        <ul className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_20rem]">
          {work.items.map((item, index) => {
            const portrait = isPortrait(item.image);
            const captionId = `trabajo-${index}`;
            return (
              <li
                key={item.link.href}
                className={portrait ? "md:col-start-2 md:row-span-2 md:row-start-1" : undefined}
              >
                <figure>
                  <Image
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    sizes={portrait ? "(min-width: 768px) 320px, 240px" : "(min-width: 768px) 60vw, 100vw"}
                    // En Next 16 la propiedad se llama preload; priority quedó obsoleta.
                    preload={index === 0}
                    className={
                      portrait
                        ? "mx-auto h-auto w-full max-w-60 rounded-xl md:max-w-none"
                        : "h-auto w-full rounded-lg border border-fg/10"
                    }
                  />
                  <figcaption id={captionId} className="mt-4 text-lg leading-relaxed">
                    <strong className="font-display">{item.name}</strong>: {item.summary}
                  </figcaption>
                </figure>
                {/* aria-describedby: tres enlaces se llaman casi igual, y así
                    el lector de pantalla dice también a qué proyecto llevan. */}
                <Link
                  href={item.link.href}
                  aria-describedby={captionId}
                  className="mt-2 inline-flex font-display text-lg font-medium text-fg-accent underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-fg"
                >
                  {item.link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 5. Las preguntas. La pregunta a la izquierda y la respuesta al lado,
          para que se lea primero lo que el visitante se está preguntando. */}
      <section aria-labelledby="preguntas" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="preguntas" className="max-w-3xl font-display text-3xl font-bold">
            {faq.title}
          </h2>
          <div className="mt-8 divide-y divide-fg/10">
            {faq.items.map((item) => (
              <div key={item.id} className="grid gap-4 py-8 md:grid-cols-[18rem_1fr] md:gap-10">
                <h3 className="font-display text-lg font-bold">{item.question}</h3>
                <div className="max-w-3xl text-lg leading-relaxed">
                  {item.answer.map((block, index) => (
                    // El índice sirve de key: los bloques son fijos y nunca se reordenan.
                    <Answer key={index} block={block} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Datos legales, discretos. Sin dirección: es un domicilio particular. */}
      <section aria-labelledby="datos-legales" className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <h2
          id="datos-legales"
          className="font-display text-sm font-medium uppercase tracking-widest text-fg-muted"
        >
          {legal.title}
        </h2>
        <dl className="mt-4 grid gap-x-8 gap-y-2 text-sm text-fg-muted sm:grid-cols-[auto_1fr]">
          {legal.items.map((item) => (
            <div key={item.term} className="contents">
              <dt className="font-bold">{item.term}</dt>
              <dd>
                {/* mailto es un enlace externo: <a>, no next/link. */}
                {item.href ? (
                  <a href={item.href} className="underline underline-offset-4 hover:text-fg">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm text-fg-muted">{legal.note}</p>
      </section>

      {/* 7. Cierre */}
      <section aria-labelledby="cierre" className="bg-surface-inverse text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="cierre" className="font-display text-3xl font-bold">
            {cta.title}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-brand-mist">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-10 inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display text-lg font-medium text-white hover:brightness-90"
          >
            {cta.label}
          </Link>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([getNavLink("/nosotros")])} />
      <WhatsAppButton message={whatsappMessages.about} />
    </>
  );
}

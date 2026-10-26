import type { ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { fixtrackPro, type ProductImage } from "@/content/productos/fixtrack-pro";
import { whatsappMessages } from "@/content/whatsapp";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/productos/fixtrack-pro">, parent: ResolvingMetadata) {
  return pageMetadata({ ...fixtrackPro.metadata, path: "/productos/fixtrack-pro" }, parent);
}

// Las capturas de celular son verticales: a todo el ancho ocuparían varias
// pantallas de alto, así que se limitan a 240 px. Las de escritorio llenan su columna.
// A las verticales se les da el ancho al que se ven y no sizes: así next/image
// genera solo 1x y 2x, en vez de 15 anchos (de 32 a 3840) que nunca se usan.
function screenshotLayout(image: ProductImage) {
  const isPortrait = image.height > image.width;
  return isPortrait
    ? {
        className: "mx-auto h-auto w-full max-w-60 rounded-xl border border-fg/10",
        width: 240,
        height: Math.round((240 * image.height) / image.width),
        sizes: undefined,
      }
    : {
        className: "h-auto w-full rounded-lg border border-fg/10",
        width: image.width,
        height: image.height,
        sizes: "(min-width: 768px) 50vw, 100vw",
      };
}

export default function FixtrackProPage() {
  const { hero, overview, problem, stats, steps, features, ai, testimonial, technology, cta } =
    fixtrackPro;

  return (
    <>
      {/* 1. Encabezado */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-8 md:grid-cols-2 md:py-20">
        <div>
                   {/* 800 × 184 a 200 px de ancho dan 46 de alto. Está arriba del todo, así
              que se carga de inmediato en vez de esperar a la carga diferida.
              Hay dos archivos porque el trazo gris del logo da 1,50:1 sobre
              tinta y desaparece. Mismo patrón que SiteHeader: un token de
              color no puede recolorear un PNG. */}
          <Image
            src={hero.logo.src}
            width={200}
            height={46}
            alt={hero.logo.alt}
            loading="eager"
            className="mb-6 block dark:hidden"
          />
          <Image
            src={hero.logo.srcDark ?? hero.logo.src}
            width={200}
            height={46}
            alt={hero.logo.alt}
            loading="eager"
            className="mb-6 hidden dark:block"
          />
          
          <p className="font-display text-sm font-medium text-fg-muted">{hero.tag}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
            {hero.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed">{hero.subtitle}</p>
        </div>
        {/* Es la primera imagen visible: se precarga. En Next 16 la propiedad
            se llama preload; priority quedó obsoleta. */}
        <Image
          src={hero.image.src}
          width={hero.image.width}
          height={hero.image.height}
          alt={hero.image.alt}
          sizes="(min-width: 768px) 50vw, 100vw"
          preload
          className="h-auto w-full rounded-lg"
        />
      </section>

      {/* Alcance: toda la operación en un solo sistema */}
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <section
          aria-labelledby="alcance"
          className="grid items-center gap-10 rounded-2xl bg-surface-muted p-6 md:grid-cols-2 md:p-10"
        >
          <div>
            <h2 id="alcance" className="font-display text-3xl font-bold">
              {overview.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{overview.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {overview.modules.map((module) => (
                <li
                  key={module}
                  className="rounded-full border border-fg/10 bg-surface px-4 py-1 font-display text-sm font-medium"
                >
                  {module}
                </li>
              ))}
            </ul>
          </div>
          {/* Borde y sombra para que se lea como una ventana de aplicación. */}
          <Image
            src={overview.image.src}
            width={overview.image.width}
            height={overview.image.height}
            alt={overview.image.alt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-xl border border-fg/10 shadow-lg shadow-brand-ink/10"
          />
        </section>
      </div>

      {/* 2. El problema */}
      <section aria-labelledby="problema" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="problema" className="font-display text-3xl font-bold">
            {problem.title}
          </h2>
          <figure className="mt-8 border-l-4 border-brand-cyan pl-6">
            <blockquote className="font-display text-2xl font-medium leading-snug">
              <p>«{problem.quote}»</p>
            </blockquote>
            {/* El contexto va en tinta y no en gris: es la prueba de que el
                producto lo construyó quien sufría el problema, y tiene que leerse. */}
            <figcaption className="mt-4">
              <p className="font-bold">{problem.quoteAuthor}</p>
              <p className="mt-1">{problem.quoteAuthorContext}</p>
            </figcaption>
          </figure>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {problem.costs.map((cost) => (
              <li key={cost} className="rounded-lg bg-surface p-6 leading-relaxed">
                {cost}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Cifras */}
      <section aria-labelledby="cifras" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="cifras" className="font-display text-3xl font-bold">
          {stats.title}
        </h2>
        {/* <dl>: cada cifra (dd) con lo que mide (dt). Así un lector de pantalla
            las lee emparejadas y no como números sueltos. */}
        <dl className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.items.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-t-4 border-brand-cyan pt-4">
              <dt className="mt-2 text-fg-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 4. Cómo funciona */}
      <section aria-labelledby="como-funciona" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="como-funciona" className="font-display text-3xl font-bold">
            {steps.title}
          </h2>
          <ol className="mt-10 space-y-16">
            {steps.items.map((step, index) => {
              const layout = screenshotLayout(step.image);
              return (
                <li key={step.title} className="grid items-center gap-8 md:grid-cols-2">
                  <div>
                    <p className="font-display text-sm font-medium text-fg-muted">
                      Paso {index + 1}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold">{step.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed">{step.description}</p>
                  </div>
                  <Image
                    src={step.image.src}
                    width={layout.width}
                    height={layout.height}
                    alt={step.image.alt}
                    sizes={layout.sizes}
                    className={layout.className}
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 5. Lo que nadie más ofrece */}
      <section aria-labelledby="diferencias" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="diferencias" className="font-display text-3xl font-bold">
          {features.title}
        </h2>
        {/* items-start: sin él, una tarjeta de solo texto se estira hasta la
            altura de la captura vertical de su vecina y queda medio vacía. */}
        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {features.items.map((feature) => (
            <article
              key={feature.title}
              className={`rounded-lg border border-fg/10 p-6 ${
                feature.images.length > 1 ? "md:col-span-2" : ""
              }`}
            >
              <h3 className="font-display text-2xl font-bold">{feature.title}</h3>
              <p className="mt-4 text-lg leading-relaxed">{feature.description}</p>
              {feature.images.length > 0 && (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {feature.images.map((image) => {
                    const layout = screenshotLayout(image);
                    return (
                      <figure key={image.src}>
                        <Image
                          src={image.src}
                          width={layout.width}
                          height={layout.height}
                          alt={image.alt}
                          sizes={layout.sizes}
                          className={layout.className}
                        />
                        {image.caption && (
                          <figcaption className="mt-2 text-center text-sm text-fg-muted">
                            {image.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 6. Redacción asistida con IA */}
      <section aria-labelledby="ia" className="bg-surface-inverse text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="ia" className="font-display text-3xl font-bold">
            {ai.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-mist">{ai.intro}</p>
          {/* El cian va solo en el borde: en la banda, todo el texto va en claro. */}
          <blockquote className="mt-10 border-l-4 border-brand-cyan pl-6 font-display text-2xl font-medium leading-snug">
            <p>«{ai.quote}»</p>
          </blockquote>
          <h3 className="mt-12 font-display text-2xl font-bold">Dos decisiones de diseño</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {ai.decisions.map((decision) => (
              <li
                key={decision}
                className="rounded-lg bg-surface-inverse-raised p-6 text-lg leading-relaxed text-brand-mist"
              >
                {decision}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Testimonio */}
      <section aria-labelledby="testimonio" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="testimonio" className="font-display text-3xl font-bold">
          {testimonial.title}
        </h2>
        <figure className="mt-8 border-l-4 border-brand-cyan pl-6">
          <blockquote className="text-lg leading-relaxed">
            <p>«{testimonial.quote}»</p>
          </blockquote>
          <figcaption className="mt-4">
            <p className="font-bold">{testimonial.author}</p>
            <p className="text-fg-muted">
              {testimonial.role}, {testimonial.company}
            </p>
          </figcaption>
        </figure>
      </section>

      {/* 8. Tecnología */}
      <section
        aria-labelledby="tecnologia"
        className="mx-auto max-w-6xl border-t border-fg/10 px-4 py-12 sm:px-8"
      >
        <h2 id="tecnologia" className="font-display text-sm font-medium uppercase tracking-widest text-fg-muted">
          {technology.title}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-fg-muted">
          {technology.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* 9. Llamada a la acción */}
      <section aria-labelledby="cta" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
          <h2 id="cta" className="font-display text-3xl font-bold">
            {cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-8 inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display font-medium text-white hover:brightness-90"
          >
            {cta.label}
          </Link>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ href: "/productos/fixtrack-pro", label: "FixTrack Pro" }])} />
      <WhatsAppButton message={whatsappMessages.fixtrack} />
    </>
  );
}

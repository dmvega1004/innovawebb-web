import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fixtrackPro, type ProductImage } from "@/content/productos/fixtrack-pro";

export const metadata: Metadata = fixtrackPro.metadata;

// Las capturas de celular son verticales: a todo el ancho ocuparían varias
// pantallas de alto, así que se limitan a 240 px. Las de escritorio llenan su columna.
function screenshotLayout(image: ProductImage) {
  const isPortrait = image.height > image.width;
  return isPortrait
    ? {
        className: "mx-auto h-auto w-full max-w-60 rounded-xl border border-brand-ink/10",
        sizes: "240px",
      }
    : {
        className: "h-auto w-full rounded-lg border border-brand-ink/10",
        sizes: "(min-width: 768px) 50vw, 100vw",
      };
}

export default function FixtrackProPage() {
  const { hero, problem, stats, steps, features, ai, testimonial, technology, cta } =
    fixtrackPro;

  return (
    <>
      {/* 1. Encabezado */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-8 md:grid-cols-2 md:py-20">
        <div>
          <p className="font-display text-sm font-medium text-brand-steel">{hero.tag}</p>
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

      {/* 2. El problema */}
      <section aria-labelledby="problema" className="bg-brand-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="problema" className="font-display text-3xl font-bold">
            {problem.title}
          </h2>
          <figure className="mt-8 border-l-4 border-brand-cyan pl-6">
            <blockquote className="font-display text-2xl font-medium leading-snug">
              <p>«{problem.quote}»</p>
            </blockquote>
            <figcaption className="mt-4 text-brand-steel">{problem.quoteAuthor}</figcaption>
          </figure>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {problem.costs.map((cost) => (
              <li key={cost} className="rounded-lg bg-white p-6 leading-relaxed">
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
              <dt className="mt-2 text-brand-steel">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 4. Cómo funciona */}
      <section aria-labelledby="como-funciona" className="bg-brand-mist">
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
                    <p className="font-display text-sm font-medium text-brand-steel">
                      Paso {index + 1}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold">{step.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed">{step.description}</p>
                  </div>
                  <Image
                    src={step.image.src}
                    width={step.image.width}
                    height={step.image.height}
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
              className={`rounded-lg border border-brand-ink/10 p-6 ${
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
                          width={image.width}
                          height={image.height}
                          alt={image.alt}
                          sizes={layout.sizes}
                          className={layout.className}
                        />
                        {image.caption && (
                          <figcaption className="mt-2 text-center text-sm text-brand-steel">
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
      <section aria-labelledby="ia" className="bg-brand-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="ia" className="font-display text-3xl font-bold">
            {ai.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-mist">{ai.intro}</p>
          {/* El cian va solo en el borde: texto cian sobre tinta está prohibido. */}
          <blockquote className="mt-10 border-l-4 border-brand-cyan pl-6 font-display text-2xl font-medium leading-snug">
            <p>«{ai.quote}»</p>
          </blockquote>
          <h3 className="mt-12 font-display text-2xl font-bold">Dos decisiones de diseño</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {ai.decisions.map((decision) => (
              <li
                key={decision}
                className="rounded-lg bg-brand-ink-soft p-6 text-lg leading-relaxed text-brand-mist"
              >
                {decision}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Testimonio */}
      {/* ⚠️ PENDIENTE DE APROBACIÓN ESCRITA de Jhon Rangel (TAELCO SYSTEMS).
          No publicar el texto del testimonio ni su nombre hasta tenerla. */}
      <section aria-labelledby="testimonio" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="testimonio" className="font-display text-3xl font-bold">
          {testimonial.title}
        </h2>
        <figure className="mt-8 border-l-4 border-brand-cyan pl-6">
          <blockquote className="text-lg leading-relaxed">
            <p>{testimonial.quote}</p>
          </blockquote>
          <figcaption className="mt-4">
            <span className="font-bold">{testimonial.author}</span>
            <span className="text-brand-steel"> · {testimonial.company}</span>
          </figcaption>
        </figure>
      </section>

      {/* 8. Tecnología */}
      <section
        aria-labelledby="tecnologia"
        className="mx-auto max-w-6xl border-t border-brand-ink/10 px-4 py-12 sm:px-8"
      >
        <h2 id="tecnologia" className="font-display text-sm font-medium uppercase tracking-widest text-brand-steel">
          {technology.title}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-brand-steel">
          {technology.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* 9. Llamada a la acción */}
      <section aria-labelledby="cta" className="bg-brand-mist">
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
    </>
  );
}

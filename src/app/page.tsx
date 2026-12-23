import type { ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { BrandIntro } from "@/components/BrandIntro";
import { CountUp } from "@/components/CountUp";
import { FirstLoadOnly } from "@/components/FirstLoadOnly";
import { NodeNetwork } from "@/components/NodeNetwork";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { homePage } from "@/content/portada";
import { whatsappMessages } from "@/content/whatsapp";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(_props: PageProps<"/">, parent: ResolvingMetadata) {
  return pageMetadata({ ...homePage.metadata, path: "/" }, parent);
}

// Cada sección de la portada termina llevando a otra página con este enlace.
// Cian Texto (5,05:1) para el texto; el cian de marca solo en el subrayado.
// group deja que la flecha reaccione al hover del enlace entero.
const sectionLinkClass =
  "group inline-flex font-display text-lg font-medium text-fg-accent underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-fg";

// Las piezas con hover (botones, tarjetas de servicio, palabras del titular y
// flechas de sección) tienen sus clases en globals.css: ahí se explica cada
// efecto y por qué van allí y no aquí.

export default function HomePage() {
  const { hero, proof, difference, services, product, testimonial, process, cta } = homePage;

  // Escala de texto: text-5xl en el h1 y las cifras, text-3xl en títulos de
  // sección y precios, text-lg en todo lo demás.
  return (
    <>
      {/* Va antes que el encabezado: globals.css usa ese orden para retrasar la
          red de nodos solo cuando hay entrada. */}
      <FirstLoadOnly>
        <BrandIntro />
      </FirstLoadOnly>

      {/* 1. Encabezado. Sin imagen a propósito: el titular es lo primero que se
          pinta y no espera a que baje ningún archivo pesado. La red de nodos
          tampoco lo retrasa: es un <canvas> que empieza vacío y dibuja su
          primer fotograma cuando el navegador queda libre, después del
          titular. Por eso llega con un fundido y no está en el HTML.
          La sección ocupa todo el ancho (isolate crea un contexto de capas
          propio, para que -z-10 deje la red detrás del texto pero delante del
          fondo de la página) y el contenido vuelve al contenedor de siempre,
          alineado con el resto de secciones. */}
      <section className="relative isolate overflow-hidden">
        {/* Por debajo de 1024 px la red vive en su propia franja, debajo de los botones
        (h-60 y el pb-52 del contenido le abren el espacio): ahí se ve completa sin pasar nunca por detras del
        texto. Desde 1024 px cubre el encabezado y la máscara (hero-network-mask, en global.css) la deja solo
        a la derecha*/}
        <div className="hero-network-mask absolute inset-x-0 bottom-0 -z-10 h-60 lg:inset-0 lg:h-auto">
          <NodeNetwork />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-52 sm:px-8 md:pt-28 lg:pb-28">
          <p className="font-display text-lg font-medium text-fg-muted">{hero.tag}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
            {/* Las palabras se separan con un espacio normal entre spans, como
                hoy: el texto sale igual de portada.ts, se parte igual al final
                de línea y un lector de pantalla lo lee de corrido. Sin
                animación al cargar: el h1 es el LCP. */}
            {hero.title.split(" ").map((word, index) => (
              <Fragment key={index}>
                {index > 0 && " "}
                <span className="title-word">{word}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton href={hero.primaryCta.href}>{hero.primaryCta.label}</PrimaryButton>
            {/* Con fondo del color de la página se ve igual que transparente,
                pero en el celular la red pasa por detrás de sus letras. */}
            <Link href={hero.secondaryCta.href} className="btn-secondary bg-surface">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. La prueba, antes del discurso */}
      <section aria-labelledby="prueba" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <h2 id="prueba" className="sr-only">
          {proof.title}
        </h2>
        {/* <dl>: cada cifra (dd) con lo que mide (dt), leídas en pareja.
            flex-col-reverse pinta la cifra arriba, pero una columna invertida
            apila desde abajo: como la rejilla iguala la altura de las tres
            tarjetas, la cifra con la etiqueta más larga quedaba más alta.
            justify-end apila desde arriba y las alinea bajo el filete. */}
        <dl className="grid gap-8 md:grid-cols-3">
          {proof.stats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col-reverse justify-end border-t-4 border-brand-cyan pt-4"
            >
              <dt className="mt-2 text-lg leading-relaxed text-fg-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold md:text-5xl">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-3xl text-lg font-bold leading-relaxed">{proof.closing}</p>
      </section>

      {/* 3. La diferencia */}
      <section aria-labelledby="diferencia" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="diferencia" className="reveal-on-scroll font-display text-3xl font-bold">
            {difference.title}
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            {difference.paragraphs.map((paragraph, index) => (
              <p key={index}>
                <RichTextContent text={paragraph} />
              </p>
            ))}
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {difference.pillars.map((pillar) => (
              <li key={pillar.title} className="reveal-on-scroll rounded-lg bg-surface p-6">
                <h3 className="font-display text-lg font-bold">{pillar.title}</h3>
                <p className="mt-2 text-lg leading-relaxed">{pillar.text}</p>
              </li>
            ))}
          </ul>
          {/* El cuarto bloque va aparte y sin tarjeta: es una voz más personal,
              no un argumento más de la lista. */}
          <p className="mt-10 max-w-3xl border-l-4 border-brand-cyan pl-6 font-display text-lg font-medium leading-relaxed">
            {difference.personalNote}
          </p>
        </div>
      </section>

      {/* 4. Servicios */}
      <section aria-labelledby="servicios" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="servicios" className="reveal-on-scroll font-display text-3xl font-bold">
          {services.title}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((service) => (
            // El revelado va en el <li> y el hover en el enlace: dos elementos
            // distintos, así una animación no interfiere con la otra.
            <li key={service.href} className="reveal-on-scroll">
              {/* Toda la tarjeta es el enlace: es un objetivo táctil grande y
                  lleva directo a la sección del servicio en /servicios. */}
              <Link href={service.href} className="service-card">
                <h3 className="font-display text-lg font-bold">{service.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-fg-muted">
                  {service.forWhom}
                </p>
                <p className="mt-auto pt-6 text-lg text-fg-muted">
                  {services.priceFromLabel}
                  <span className="block font-display text-3xl font-bold text-fg">
                    {service.priceFrom}
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={services.link.href} className={`mt-8 ${sectionLinkClass}`}>
          {services.link.label}
          <span aria-hidden="true" className="section-arrow">&nbsp;→</span>
        </Link>
      </section>

      {/* 5. Producto propio */}
      <section aria-labelledby="producto" className="bg-surface-muted">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-8 md:grid-cols-2">
          <div>
            <p className="font-display text-lg font-medium text-fg-muted">{product.tag}</p>
            <h2 id="producto" className="reveal-on-scroll mt-2 font-display text-3xl font-bold">
              {product.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {product.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                <strong>{product.whyItMatters.lead}</strong> {product.whyItMatters.text}
              </p>
            </div>
            <Link href={product.link.href} className={`mt-8 ${sectionLinkClass}`}>
              {product.link.label}
              <span aria-hidden="true" className="section-arrow">&nbsp;→</span>
            </Link>
          </div>
          {/* Está bajo el pliegue: se deja la carga diferida por defecto para
              que no compita con el titular. sizes le dice al navegador que
              nunca se muestra a más de 560 px (la mitad del contenedor), así
              no descarga la versión de 1920 en escritorio. */}
          <Image
            src={product.image.src}
            width={product.image.width}
            height={product.image.height}
            alt={product.image.alt}
            sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-xl border border-fg/10 shadow-lg shadow-brand-ink/10"
          />
        </div>
      </section>

      {/* 6. Testimonio */}
      <section aria-labelledby="testimonio" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 id="testimonio" className="reveal-on-scroll font-display text-3xl font-bold">
          {testimonial.title}
        </h2>
        <figure className="mt-8 max-w-4xl border-l-4 border-brand-cyan pl-6">
          <blockquote className="text-lg leading-relaxed">
            <p>«{testimonial.quote}»</p>
          </blockquote>
          <figcaption className="mt-4 text-lg">
            <p className="font-bold">{testimonial.author}</p>
            <p className="text-fg-muted">
              {testimonial.role}, {testimonial.company}
            </p>
          </figcaption>
        </figure>
        <p className="mt-8 text-lg font-bold">{testimonial.followUp}</p>
      </section>

      {/* 7. Proceso */}
      <section aria-labelledby="proceso" className="border-t border-fg/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 id="proceso" className="reveal-on-scroll font-display text-3xl font-bold">
            {process.title}
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step, index) => (
              <li key={step.title} className="reveal-on-scroll border-t-4 border-brand-cyan pt-4">
                <p className="font-display text-lg font-medium text-fg-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-lg leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href={process.link.href} className={`mt-10 ${sectionLinkClass}`}>
            {process.link.label}
            <span aria-hidden="true" className="section-arrow">&nbsp;→</span>
          </Link>
        </div>
      </section>

      {/* 8. Cierre */}
      <section aria-labelledby="cta" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
          <h2 id="cta" className="reveal-on-scroll font-display text-3xl font-bold">
            {cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed">{cta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PrimaryButton href={cta.primary.href}>{cta.primary.label}</PrimaryButton>
            {/* Enlace externo: <a>, porque next/link es solo para rutas internas. */}
            <a href={cta.whatsapp.href} className="btn-secondary">
              {cta.whatsapp.label}
            </a>
          </div>
        </div>
      </section>
      <WhatsAppButton message={whatsappMessages.home} />
    </>
  );
}

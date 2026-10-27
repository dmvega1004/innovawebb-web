import type { ResolvingMetadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { getStartingPrice, servicesPage } from "@/content/servicios";
import { whatsappMessages } from "@/content/whatsapp";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd, servicesJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/servicios">, parent: ResolvingMetadata) {
  return pageMetadata({ ...servicesPage.metadata, path: "/servicios" }, parent);
}

// Viñetas hechas con CSS en vez de iconos: el título de cada lista ya dice si
// es lo que incluye o lo que no, así que la marca es solo apoyo visual.
const includedItemClass =
  "relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2.5 before:rounded-full before:bg-brand-cyan";
const excludedItemClass =
  "relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-0.5 before:w-3 before:bg-fg-muted";

export default function ServicesPage() {
  const { hero, pricingNote, labels, services, support, cta } = servicesPage;

  // Escala de texto de la página, para no pasar de tres tamaños por pantalla:
  // text-5xl solo en el h1, text-3xl en títulos de sección y precios, y
  // text-lg para todo lo demás. La jerarquía restante sale del peso y el color.
  return (
    <>
      {/* 1. Encabezado con el índice de precios */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-20">
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{hero.intro}</p>

        {/* Quien llega a esta página viene buscando precios: el precio de
            entrada de cada servicio está a la vista sin hacer scroll, y cada
            tarjeta lleva a su sección. */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.id}>
              <Link
                href={`#${service.id}`}
                className="flex h-full flex-col rounded-lg border border-fg/10 border-t-4 border-t-brand-cyan px-5 py-4 hover:border-fg/30 hover:border-t-brand-cyan-hover"
              >
                <span className="font-display text-lg font-bold">{service.title}</span>
                <span className="mt-2 text-lg text-fg-muted">{labels.priceFrom}</span>
                <span className="font-display text-3xl font-bold">
                  {getStartingPrice(service)}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-lg border-l-4 border-brand-cyan bg-surface-muted p-5 text-lg leading-relaxed">
          <RichTextContent text={pricingNote} />
        </p>
      </section>

      {/* 2. Los cuatro servicios, con la misma estructura de seis apartados */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          aria-labelledby={`${service.id}-titulo`}
          // scroll-mt: al saltar desde el índice, la cabecera fija (64 px)
          // no tapa el título de la sección.
          className="scroll-mt-16 border-t border-fg/10"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
            <p className="font-display text-lg font-medium text-fg-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 id={`${service.id}-titulo`} className="font-display text-3xl font-bold">
              {service.title}
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-bold">{labels.forWhom}</h3>
                <p className="mt-2 text-lg leading-relaxed">{service.forWhom}</p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">{labels.whatWeBuild}</h3>
                <p className="mt-2 text-lg leading-relaxed">
                  <RichTextContent text={service.whatWeBuild} />
                </p>
              </div>
            </div>

            <h3 className="mt-12 font-display text-lg font-bold">{labels.tiers}</h3>
            {/* Mismo número de columnas en todos los servicios, aunque uno tenga
                un solo nivel y otro tres: así cada tarjeta mide lo mismo en toda
                la página y los precios se comparan también entre servicios. */}
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.tiers.map((tier) => (
                <li
                  key={tier.name}
                  className="flex flex-col rounded-lg border-t-4 border-brand-cyan bg-surface-muted p-6"
                >
                  <h4 className="font-display text-lg font-bold">{tier.name}</h4>
                  {tier.description && (
                    <p className="mt-1 text-lg leading-relaxed text-fg-muted">
                      {tier.description}
                    </p>
                  )}
                  {/* mt-auto empuja precio y plazo al fondo de la tarjeta: con o
                      sin descripción, quedan alineados entre tarjetas vecinas. */}
                  <dl className="mt-auto pt-6">
                    <div>
                      {/* Un nivel sin precio de referencia muestra «Cotización»
                          al mismo tamaño, para que la tarjeta siga alineada con
                          sus vecinas y se compare igual. */}
                      <dt className="text-lg text-fg-muted">
                        {tier.priceFrom ? labels.priceFrom : labels.price}
                      </dt>
                      <dd className="font-display text-3xl font-bold">
                        {tier.priceFrom ?? labels.quote}
                      </dd>
                    </div>
                    <div className="mt-3 flex gap-2 text-lg">
                      <dt className="text-fg-muted">{labels.timeline}:</dt>
                      <dd className="font-bold">{tier.timeline}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            {service.tiersNote && (
              <p className="mt-4 text-lg text-fg-muted">{service.tiersNote}</p>
            )}

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-bold">{service.includedTitle}</h3>
                <ul className="mt-4 space-y-3 text-lg leading-relaxed">
                  {service.included.map((item, itemIndex) => (
                    <li key={itemIndex} className={includedItemClass}>
                      <RichTextContent text={item} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">{labels.excluded}</h3>
                <ul className="mt-4 space-y-3 text-lg leading-relaxed">
                  {service.excluded.map((item) => (
                    <li key={item} className={excludedItemClass}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Justo después de «Qué no incluye»: quien acaba de leer que la
                redacción no va en el paquete encuentra aquí cuánto cuesta.
                Las tarjetas copian las de los niveles para que el precio se
                lea igual en todo el servicio. */}
            {service.addOns && (
              <div className="mt-12">
                <h3 className="font-display text-lg font-bold">{service.addOns.title}</h3>
                <p className="mt-2 max-w-3xl text-lg leading-relaxed">{service.addOns.intro}</p>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {service.addOns.items.map((addOn) => (
                    <li
                      key={addOn.name}
                      className="flex flex-col rounded-lg border border-fg/10 bg-surface-muted p-6"
                    >
                      <h4 className="font-display text-lg font-bold">{addOn.name}</h4>
                      <p className="mt-1 text-lg leading-relaxed text-fg-muted">
                        {addOn.description}
                      </p>
                      <dl className="mt-auto pt-6">
                        <dt className="text-lg text-fg-muted">
                          {addOn.from ? labels.priceFrom : labels.price}
                        </dt>
                        <dd>
                          <span className="font-display text-3xl font-bold">{addOn.price}</span>
                          {addOn.unit && <span className="text-lg"> {addOn.unit}</span>}
                        </dd>
                      </dl>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.comparison && (
              <div className="mt-16">
                <h3 className="font-display text-2xl font-bold">{service.comparison.title}</h3>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed">
                  <RichTextContent text={service.comparison.intro} />
                </p>
                <div className="mt-8 space-y-6">
                  {service.comparison.options.map((option) => (
                    <div
                      key={option.title}
                      className="rounded-lg border border-fg/10 bg-surface-muted p-6"
                    >
                      <h4 className="font-display text-lg font-bold">{option.title}</h4>
                      <p className="mt-2 text-lg leading-relaxed">{option.text}</p>
                      <p className="mt-4 text-lg leading-relaxed">
                        <strong className="font-bold">Es la decisión correcta si </strong>
                        {option.forWhom}
                      </p>
                      <p className="mt-4 text-lg leading-relaxed">
                        <strong className="font-bold">{option.limitationsLabel} </strong>
                        {option.limitations}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-8 max-w-3xl text-lg leading-relaxed">
                  <RichTextContent text={service.comparison.close} />
                </p>
              </div>
            )}

            {service.approach && (
              <div className="mt-12 border-l-4 border-brand-cyan pl-6">
                <h3 className="font-display text-lg font-bold">{service.approach.title}</h3>
                <p className="mt-2 max-w-3xl text-lg leading-relaxed">
                  <RichTextContent text={service.approach.text} />
                </p>
              </div>
            )}

            <div className="mt-12 rounded-lg border border-fg/10 p-6">
              <h3 className="font-display text-lg font-bold">{labels.proof}</h3>
              <p className="mt-2 text-lg leading-relaxed">
                <RichTextContent text={service.proof} />
              </p>
            </div>

            {service.localPage && (
              <p className="mt-8 max-w-3xl text-lg leading-relaxed">
                {service.localPage.text}{" "}
                <Link
                  href={service.localPage.href}
                  className="font-display font-medium text-fg-accent underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-fg"
                >
                  {service.localPage.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            )}
          </div>
        </section>
      ))}

      {/* 3. Soporte y evolución: fondo tinta para que no se lea como un quinto
          servicio sino como algo que se suma a cualquiera de los cuatro. */}
      <section
        id="soporte-y-evolucion"
        aria-labelledby="soporte-titulo"
        className="scroll-mt-16 bg-surface-inverse text-white"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-8 md:grid-cols-2">
          <div>
            <p className="font-display text-lg font-medium text-brand-mist">{support.scope}</p>
            <h2 id="soporte-titulo" className="mt-2 font-display text-3xl font-bold">
              {support.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-mist">{support.description}</p>
            {/* El cian va solo en el borde: en la banda, todo el texto va en claro. */}
            <p className="mt-8 border-l-4 border-brand-cyan pl-6 text-lg text-brand-mist">
              {labels.priceFrom}{" "}
              <strong className="font-display text-3xl font-bold text-white">
                {support.priceFrom}
              </strong>{" "}
              {support.period}
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">{support.includedTitle}</h3>
            <ul className="mt-4 space-y-3 text-lg leading-relaxed text-brand-mist">
              {support.included.map((item) => (
                <li
                  key={item}
                  className="relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2.5 before:rounded-full before:bg-brand-mist"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-4">
              <p className="rounded-lg bg-surface-inverse-raised p-5 text-lg leading-relaxed font-bold">
                {support.guarantee}
              </p>
              <p className="rounded-lg bg-surface-inverse-raised p-5 text-lg leading-relaxed text-brand-mist">
                <strong className="text-white">{support.noLockIn.title}</strong>{" "}
                {support.noLockIn.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cierre. La nota de precios se repite aquí a propósito: quien llega
          al final ya leyó las cifras y es cuando más la necesita. */}
      <section aria-labelledby="cta" className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
          <h2 id="cta" className="font-display text-3xl font-bold">
            {cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed">{cta.text}</p>
          <p className="mx-auto mt-6 max-w-2xl rounded-lg bg-surface p-5 text-lg leading-relaxed">
            <RichTextContent text={pricingNote} />
          </p>
          <Link
            href={cta.href}
            className="mt-8 inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display text-lg font-medium text-white hover:brightness-90"
          >
            {cta.label}
          </Link>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([getNavLink("/servicios")])} />
      <JsonLd data={servicesJsonLd(servicesPage.services)} />
      <WhatsAppButton message={whatsappMessages.services} />
    </>
  );
}

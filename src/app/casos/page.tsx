import type { ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { caseStudies, casesIndex } from "@/content/casos";
import { whatsappMessages } from "@/content/whatsapp";
import { isPortrait } from "@/lib/image-orientation";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/casos">, parent: ResolvingMetadata) {
  return pageMetadata(
    { title: "Casos de clientes | InnovaWebb", description: casesIndex.intro, path: "/casos" },
    parent,
  );
}

export default function CasesPage() {
  const { title, intro, ownProduct } = casesIndex;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-20">
      <h1 className="font-display text-4xl font-bold">{title}</h1>
      <p className="mt-6 max-w-2xl leading-relaxed">{intro}</p>

      <ul className="mt-12 space-y-8">
        {caseStudies.map((caseStudy, index) => {
          const { image } = caseStudy.card;
          const imageIsPortrait = isPortrait(image);
          return (
            <li key={caseStudy.slug}>
              {/* relative + after:inset-0 en el enlace del título: toda la
                  tarjeta es clicable, pero el nombre accesible del enlace es
                  solo el nombre del caso, no la tarjeta leída de corrido. */}
              <article
                className={`relative grid items-center gap-8 rounded-2xl border border-fg/10 bg-surface p-6 hover:border-brand-cyan md:p-10 ${
                  imageIsPortrait ? "md:grid-cols-[1fr_auto]" : "md:grid-cols-2"
                }`}
              >
                <div>
                  <p className="font-display font-medium text-fg-muted">
                    {caseStudy.projectType} · {caseStudy.year}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold">
                    <Link
                      href={`/casos/${caseStudy.slug}`}
                      className="after:absolute after:inset-0 after:rounded-2xl"
                    >
                      {caseStudy.name}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-xl leading-relaxed">{caseStudy.card.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <p aria-hidden="true" className="font-display font-medium text-fg-accent">
                      Ver el caso →
                    </p>
                    {/* relative z-10: queda por encima del enlace que cubre la
                        tarjeta, para que este clic lleve al sitio externo. */}
                    {caseStudy.externalLink && (
                      <ExternalLink
                        href={caseStudy.externalLink.href}
                        className="relative z-10 text-fg-muted underline underline-offset-4 hover:text-fg"
                      >
                        {new URL(caseStudy.externalLink.href).hostname}
                      </ExternalLink>
                    )}
                  </div>
                </div>
                {/* La primera tarjeta está arriba del todo: su imagen se precarga. */}
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes={imageIsPortrait ? "(min-width: 768px) 224px, 192px" : "(min-width: 768px) 50vw, 100vw"}
                  preload={index === 0}
                  className={
                    imageIsPortrait
                      ? "mx-auto h-auto w-full max-w-48 rounded-xl md:max-w-56"
                      : "h-auto w-full rounded-lg border border-fg/10"
                  }
                />
              </article>
            </li>
          );
        })}
      </ul>

      {/* Producto propio, no caso de cliente: fondo Gris Bruma, sin borde ni
          imagen y con etiqueta, para que la diferencia se vea sin leer. */}
      <aside aria-labelledby="producto-propio" className="mt-16 rounded-2xl bg-surface-muted p-6 md:p-10">
        <p className="inline-flex rounded-full bg-surface px-4 py-1 font-display font-medium">
          {ownProduct.tag}
        </p>
        <h2 id="producto-propio" className="mt-4 font-display text-2xl font-bold">
          {ownProduct.title}
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed">{ownProduct.text}</p>
        <Link
          href={ownProduct.href}
          className="mt-6 inline-flex font-display font-medium text-fg-accent underline underline-offset-4 hover:no-underline"
        >
          {ownProduct.label} →
        </Link>
      </aside>
      <JsonLd data={breadcrumbJsonLd([getNavLink("/casos")])} />
      <WhatsAppButton message={whatsappMessages.cases} />
    </div>
  );
}

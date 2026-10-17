import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseBlockContent } from "@/components/CaseBlockContent";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { caseStudies, getCaseStudy } from "@/content/casos";
import { caseMessage } from "@/content/whatsapp";
import { isPortrait } from "@/lib/image-orientation";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Al compilar, Next.js llama a esta función y genera un HTML por cada slug.
export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

// Un slug que no salió de generateStaticParams da 404 directamente, sin
// intentar renderizar la página en el servidor en el momento de la visita.
export const dynamicParams = false;

export async function generateMetadata(
  { params }: PageProps<"/casos/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) {
    notFound();
  }
  // El resumen de la tarjeta es corto (menos de 160 caracteres), justo lo que
  // Google muestra de una descripción sin cortarla.
  // El titular termina en punto, que en un <title> sobra.
  const headline = caseStudy.hero.title.replace(/\.$/, "");
  return pageMetadata(
    {
      title: `${headline} | ${caseStudy.name} | InnovaWebb`,
      description: caseStudy.card.summary,
      path: `/casos/${caseStudy.slug}`,
    },
    parent,
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/casos/[slug]">) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  // Con dynamicParams = false no debería llegar aquí un slug inventado, pero
  // notFound() además le confirma a TypeScript que de aquí en adelante
  // caseStudy existe.
  if (!caseStudy) {
    notFound();
  }

  const { hero, externalLink, sections, cta } = caseStudy;
  const heroIsPortrait = isPortrait(hero.image);

  return (
    <>
      {/* Encabezado. Un mockup vertical va en una columna estrecha a la
          derecha; una captura de escritorio se reparte el ancho con el texto. */}
      <section
        className={`mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-8 md:py-20 ${
          heroIsPortrait ? "md:grid-cols-[1fr_auto]" : "md:grid-cols-2"
        }`}
      >
        <div>
          <p className="font-display font-medium text-fg-muted">{hero.tag}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight">{hero.title}</h1>
          <p className="mt-6 max-w-xl leading-relaxed">{hero.intro}</p>
          {externalLink && (
            <ExternalLink
              href={externalLink.href}
              className="mt-8 inline-flex items-center rounded-full border border-fg/20 px-6 py-3 font-display font-medium hover:border-brand-cyan-hover"
            >
              {externalLink.label}
            </ExternalLink>
          )}
        </div>
        {/* Es la imagen que decide el LCP: se precarga. En Next 16 la
            propiedad se llama preload; priority quedó obsoleta. */}
        <Image
          src={hero.image.src}
          width={hero.image.width}
          height={hero.image.height}
          alt={hero.image.alt}
          sizes={heroIsPortrait ? "(min-width: 768px) 288px, 240px" : "(min-width: 768px) 50vw, 100vw"}
          preload
          className={
            heroIsPortrait
              ? "mx-auto h-auto w-full max-w-60 rounded-xl md:max-w-72"
              : "h-auto w-full rounded-lg border border-fg/10 shadow-lg shadow-brand-ink/10"
          }
        />
      </section>

      {/* Secciones del caso: el orden y el contenido salen de los datos. */}
      {sections.map((section, index) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className={index % 2 === 0 ? "bg-surface-muted" : "bg-surface"}
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
            <h2 id={section.id} className="max-w-3xl font-display text-2xl font-bold">
              {section.title}
            </h2>
            {section.blocks.map((block, blockIndex) => (
              // El índice sirve de key: los bloques son fijos y nunca se reordenan.
              <CaseBlockContent key={blockIndex} block={block} />
            ))}
          </div>
        </section>
      ))}

      {/* Llamada a la acción. El borde superior la separa de la última
          sección, que según el número de secciones puede ser gris o blanca. */}
      <section aria-labelledby="cta" className="border-t border-fg/10 bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
          <h2 id="cta" className="font-display text-2xl font-bold">
            {cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-8 inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display font-medium text-white hover:brightness-90"
          >
            {cta.label}
          </Link>
        </div>
      </section>
      <JsonLd
        data={breadcrumbJsonLd([
          getNavLink("/casos"),
          { href: `/casos/${caseStudy.slug}`, label: caseStudy.name },
        ])}
      />
      <WhatsAppButton message={caseMessage(caseStudy.name)} />
    </>
  );
}

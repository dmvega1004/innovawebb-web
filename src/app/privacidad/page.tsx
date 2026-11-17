import type { ResolvingMetadata } from "next";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { privacyPage, type LegalBlock } from "@/content/privacidad";
import { whatsappMessages } from "@/content/whatsapp";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/privacidad">, parent: ResolvingMetadata) {
  return pageMetadata({ ...privacyPage.metadata, path: "/privacidad" }, parent);
}

// Un switch sobre «type»: TypeScript sabe qué campos tiene cada bloque en cada
// caso, y si mañana se añade un tipo nuevo sin dibujarlo aquí, el build falla.
function renderBlock(block: LegalBlock, key: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={key}>
          <RichTextContent text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul key={key} className="space-y-2">
          {block.items.map((item, index) => (
            <li
              key={index}
              className="relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2.5 before:rounded-full before:bg-brand-cyan"
            >
              <RichTextContent text={item} />
            </li>
          ))}
        </ul>
      );
    case "subheading":
      return (
        <h3 key={key} className="pt-2 font-display text-lg font-bold">
          {block.text}
        </h3>
      );
    default: {
      // Aquí solo se llega si existe un tipo de bloque sin caso propio. Con
      // todos cubiertos, «block» es de tipo never y esto compila; con uno
      // olvidado, deja de compilar y el error señala esta línea.
      const unhandled: never = block;
      return unhandled;
    }
  }
}

export default function PrivacyPage() {
  const { title, effectiveFrom, lastUpdated, sections } = privacyPage;

  // Texto largo para leer de corrido: una sola columna estrecha (max-w-3xl),
  // que es más cómoda que una línea a todo el ancho. Tres tamaños: text-5xl
  // en el h1, text-2xl en los títulos de sección y text-lg en el resto.
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8 md:py-20">
      <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
      <p className="mt-6 text-lg text-fg-muted">
        {effectiveFrom.label} {effectiveFrom.value} · {lastUpdated.label} {lastUpdated.value}
      </p>

      {sections.map((section, index) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className="mt-12 border-t border-fg/10 pt-8"
        >
          <h2 id={section.id} className="font-display text-2xl font-bold">
            <span className="text-fg-muted">{index + 1} · </span>
            {section.title}
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            {section.blocks.map(renderBlock)}
          </div>
        </section>
      ))}
      <JsonLd data={breadcrumbJsonLd([{ href: "/privacidad", label: privacyPage.title }])} />
      <WhatsAppButton message={whatsappMessages.privacy} />
    </article>
  );
}

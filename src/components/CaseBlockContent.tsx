import { CaseImages } from "@/components/CaseImages";
import { RichTextContent } from "@/components/ui/RichTextContent";
import type { CaseBlock } from "@/content/casos";

type CaseBlockContentProps = {
  block: CaseBlock;
};

// Un switch sobre `type`: dentro de cada case, TypeScript ya sabe qué campos
// tiene el bloque. El default cierra la puerta a olvidos: si mañana se añade un
// tipo nuevo a CaseBlock y no se pinta aquí, el build falla.
//
// El texto se limita a max-w-3xl (unos 75 caracteres por línea, lo cómodo de
// leer); las imágenes usan todo el ancho de la sección.
export function CaseBlockContent({ block }: CaseBlockContentProps) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="mt-4 max-w-3xl leading-relaxed">
          <RichTextContent text={block.text} />
        </p>
      );

    case "subheading":
      return <h3 className="mt-10 max-w-3xl font-display font-bold">{block.text}</h3>;

    case "list":
      return (
        <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-6 leading-relaxed marker:text-brand-cyan">
          {block.items.map((item, index) => (
            // El índice sirve de key: la lista es fija y nunca se reordena.
            <li key={index}>
              <RichTextContent text={item} />
            </li>
          ))}
        </ul>
      );

    case "features":
      return (
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {block.items.map((item) => (
            <li key={item.title} className="rounded-lg border border-brand-ink/10 bg-white p-6">
              <h3 className="font-display font-bold">{item.title}</h3>
              <p className="mt-2 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      );

    case "definitions":
      // <dl>: cada descripción (dd) junto a lo que describe (dt), para que un
      // lector de pantalla las lea emparejadas.
      return (
        <dl className="mt-6 max-w-3xl divide-y divide-brand-ink/10">
          {block.items.map((item) => (
            <div key={item.term} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-display font-medium text-brand-steel">{item.term}</dt>
              <dd className="leading-relaxed">{item.description}</dd>
            </div>
          ))}
        </dl>
      );

    case "quote":
      return (
        <blockquote className="mt-8 max-w-3xl border-l-4 border-brand-cyan pl-6 font-display text-2xl font-medium leading-snug">
          <p>«{block.text}»</p>
        </blockquote>
      );

    case "images":
      return <CaseImages images={block.images} />;

    default: {
      // Si todos los tipos tienen su case, aquí `block` es de tipo never.
      // Si falta uno, esta asignación no compila.
      const unhandled: never = block;
      return unhandled;
    }
  }
}

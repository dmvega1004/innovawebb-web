import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";

// Cómo se pinta cada elemento de Markdown en los artículos del blog. Next lo
// exige para usar MDX con App Router y lo aplica a todos los .mdx.
//
// Mismos tokens que el resto del sitio, así que el tema oscuro sale solo. Tres
// tamaños de texto: el h1 lo pinta la página (text-4xl), los h2 aquí
// (text-2xl) y todo lo demás, código incluido, al tamaño base.
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 font-display text-2xl font-bold" {...props} />,
  h3: (props) => <h3 className="mt-8 font-display font-bold" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed" {...props} />,
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-brand-cyan" {...props} />
  ),
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-6 border-l-4 border-brand-cyan pl-4 *:first:mt-0" {...props} />
  ),
  a: ({ href = "", children }) => {
    const className = "text-fg-accent underline underline-offset-4 hover:no-underline";
    // Las rutas propias empiezan por «/» y navegan sin recargar.
    return href.startsWith("/") ? (
      <Link href={href} className={className}>
        {children}
      </Link>
    ) : (
      <ExternalLink href={href} className={className}>
        {children}
      </ExternalLink>
    );
  },
  // En móvil una tabla puede no caber: se desplaza ella, no la página.
  table: (props) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-left tabular-nums" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-fg/20 py-2 pr-4 font-bold" {...props} />,
  // Solo la primera columna, la del texto, puede partirse: una cifra como
  // «13.745 B» partida en dos renglones se lee mal.
  td: (props) => (
    <td className="border-b border-fg/10 py-2 pr-4 not-first:whitespace-nowrap" {...props} />
  ),
  // tabIndex: un bloque más ancho que la pantalla se desplaza en horizontal, y
  // sin foco quien usa teclado no podría leer el final de las líneas.
  // surface-muted es el fondo para el que están medidos los colores del
  // resaltado (globals.css).
  pre: (props) => (
    <pre
      tabIndex={0}
      className="mt-6 overflow-x-auto rounded-lg border border-fg/10 bg-surface-muted p-4 leading-relaxed"
      {...props}
    />
  ),
  // El código de un bloque llega con la clase de su lenguaje (language-bash);
  // el de dentro de una frase, sin ninguna. Por eso todo bloque del blog
  // declara su lenguaje, aunque sea ```text.
  code: ({ className, ...props }) =>
    className ? (
      <code className={className} {...props} />
    ) : (
      <code className="rounded bg-surface-muted px-1.5 py-0.5" {...props} />
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}

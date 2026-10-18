import type { JsonLdNode } from "@/lib/structured-data";

type JsonLdProps = {
  data: JsonLdNode;
};

// <script> nativo y no next/script: el JSON-LD son datos, no código que se
// ejecute, y no añade JavaScript a la página.
//
// El replace cambia «<» por su código <. Sin él, un texto que contuviera
// «</script>» cerraría la etiqueta antes de tiempo y lo que viniera detrás se
// interpretaría como HTML. Es lo que recomienda la guía de JSON-LD de Next.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

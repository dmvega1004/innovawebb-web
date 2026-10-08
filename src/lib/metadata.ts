import type { Metadata, ResolvingMetadata } from "next";

// Lo que es igual en todas las tarjetas para compartir. La imagen no está
// aquí: Next la toma de src/app/opengraph-image.png por convención de nombre,
// con su tamaño, su alt (opengraph-image.alt.txt) y un hash en la URL para que
// las plataformas no sirvan una versión vieja de su caché.
export const sharedOpenGraph = {
  siteName: "InnovaWebb",
  type: "website",
  locale: "es_CO",
} satisfies Metadata["openGraph"];

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

// Por qué esto no es un objeto simple:
//
// Next fusiona los metadatos de cada segmento de forma superficial: si una
// página define openGraph, reemplaza el objeto entero del padre, imagen
// incluida. Sin openGraph propio, la página hereda el del layout y su tarjeta
// dice ser la portada (título y og:url). Con openGraph propio, pierde la
// imagen. La salida es leer los metadatos ya resueltos del padre (parent) y
// reponer sus imágenes.
//
// twitter:image se toma de las imágenes de Open Graph, no de parent.twitter:
// Next rellena las de Twitter al final, así que en parent todavía no están.
// La documentación no lo dice; se descubrió midiendo el HTML servido.
export async function pageMetadata(
  { title, description, path }: PageMetadataInput,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const parentImages = (await parent).openGraph?.images ?? [];

  return {
    title,
    description,
    openGraph: { ...sharedOpenGraph, title, description, url: path, images: parentImages },
    twitter: { card: "summary_large_image", title, description, images: parentImages },
  };
}

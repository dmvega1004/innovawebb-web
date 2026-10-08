import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Se permite todo: las páginas que no deben indexarse (/estilos, /nosotros) lo
// dicen con robots: { index: false } en su metadata. Bloquearlas aquí sería
// contraproducente: si el rastreador no puede entrar, no ve ese noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/casos";
import { siteUrl } from "@/lib/site";

// Páginas fijas que se indexan. No se reutiliza el menú (mainNavLinks): una
// página puede quedar fuera del menú y seguir siendo pública, como /privacidad.
// /estilos no está porque lleva robots: { index: false }, y una página que no
// se indexa no se anuncia.
const staticPaths = [
  "/",
  "/servicios",
  "/desarrollo-web-bucaramanga",
  "/proceso",
  "/casos",
  "/productos/fixtrack-pro",
  "/nosotros",
  "/contacto",
  "/privacidad",
];

// Sin lastModified: con new Date() cada despliegue diría que todo cambió, y
// Google aprende a ignorar un lastmod que no es fiable.
export default function sitemap(): MetadataRoute.Sitemap {
  // Las fichas de casos salen de los mismos datos que generan sus páginas:
  // un caso nuevo en caseStudies aparece aquí sin tocar este archivo.
  const casePaths = caseStudies.map((caseStudy) => `/casos/${caseStudy.slug}`);

  return [...staticPaths, ...casePaths].map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
  }));
}

// Datos estructurados (JSON-LD): le dicen a Google qué significa el sitio,
// no cómo se pinta. No mejoran la posición; quitan ambigüedad.
//
// Todo sale de los datos que ya usa el sitio. Cada cosa declarada aquí es una
// cosa que hay que mantener cierta, así que no se declara nada que no exista:
// ni valoraciones, ni reseñas, ni empleados, ni fecha de fundación.

import {
  contactEmail,
  contactLocality,
  contactPhone,
  contactRegion,
  openingHours,
  serviceAreas,
} from "@/content/contacto";
import { legalName, taxId } from "@/content/legal";
import type { RichText } from "@/content/rich-text";
import type { Service } from "@/content/servicios";
import type { BlogPost } from "@/lib/blog";
import type { NavLink } from "@/lib/navigation";
import { siteUrl } from "@/lib/site";

export type JsonLdValue = string | number | JsonLdNode | JsonLdValue[];
export type JsonLdNode = { [key: string]: JsonLdValue };

// Identificador del negocio. Los servicios lo citan como proveedor en vez de
// repetir sus datos: es la forma de decir «el mismo de antes».
const businessId = `${siteUrl}/#negocio`;

// Las mismas cuatro ciudades del perfil de Google Business.
const areaServed: JsonLdNode[] = serviceAreas.map((city) => ({
  "@type": "City",
  name: city,
  containedInPlace: { "@type": "State", name: contactRegion },
}));

// ProfessionalService es el tipo de negocio local para servicios
// profesionales; equivale a la categoría «Diseñador web» del perfil.
//
// ⚠️ Sin dirección postal: es un domicilio particular. Es un negocio de área
// de servicio, que se declara con areaServed. La address lleva solo ciudad,
// departamento y país, que ya se publican en el pie, porque Google la pide
// para validar un negocio local.
export function businessJsonLd(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: "InnovaWebb",
    url: siteUrl,
    logo: `${siteUrl}/logo-cuadrado.png`,
    image: `${siteUrl}/logo-cuadrado.png`,
    telephone: contactPhone,
    email: contactEmail,
    legalName,
    taxID: taxId,
    address: {
      "@type": "PostalAddress",
      addressLocality: contactLocality,
      addressRegion: contactRegion,
      addressCountry: "CO",
    },
    areaServed,
    openingHoursSpecification: openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
  };
}

// Migas de pan: Inicio y luego la ruta de la página. Recibe solo lo que va
// después de Inicio.
export function breadcrumbJsonLd(trail: NavLink[]): JsonLdNode {
  const items = [{ href: "/", label: "Inicio" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.label,
      item: link.href === "/" ? siteUrl : `${siteUrl}${link.href}`,
    })),
  };
}

// Un artículo del blog. El autor y el editor son el negocio, citado por su @id:
// los artículos hablan en plural, en nombre de InnovaWebb. Sin imagen, porque
// el artículo no tiene una propia.
export function blogPostingJsonLd(post: BlogPost): JsonLdNode {
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: "es-CO",
    url,
    mainEntityOfPage: url,
    author: { "@id": businessId },
    publisher: { "@id": businessId },
  };
}

// Las negritas no significan nada para Google: se quedan solo las palabras.
function plainText(text: RichText): string {
  if (typeof text === "string") return text;
  return text.map((part) => (typeof part === "string" ? part : part.strong)).join("");
}

// Los cuatro servicios, sin precios: un precio declarado aquí es un precio que
// hay que mantener sincronizado, y el alcance acordado no lo incluye.
export function servicesJsonLd(services: Service[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      "@id": `${siteUrl}/servicios#${service.id}`,
      url: `${siteUrl}/servicios#${service.id}`,
      name: service.title,
      serviceType: service.title,
      description: plainText(service.whatWeBuild),
      provider: { "@id": businessId },
      areaServed,
    })),
  };
}

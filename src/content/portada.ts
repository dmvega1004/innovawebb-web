// Contenido de la portada, separado de la presentación.
// Fuente: content/borradores/portada.md.

import { contactPhone, whatsappUrlWithText } from "@/content/contacto";
import type { RichText } from "@/content/rich-text";
import { getStartingPrice, servicesPage } from "@/content/servicios";
import { whatsappMessages } from "@/content/whatsapp";

export type HomeLink = { label: string; href: string };

export type HomeService = {
  title: string;
  priceFrom: string;
  forWhom: string;
  href: string;
};

export type HomePage = {
  metadata: { title: string; description: string };
  hero: {
    tag: string;
    title: string;
    subtitle: string;
    primaryCta: HomeLink;
    secondaryCta: HomeLink;
  };
  proof: {
    // Sin título visible: las cifras hablan solas. El título existe para
    // lectores de pantalla, que navegan la página por encabezados.
    title: string;
    stats: { value: string; label: string }[];
    closing: string;
  };
  difference: {
    title: string;
    paragraphs: RichText[];
    pillars: { title: string; text: string }[];
    personalNote: string;
  };
  services: {
    title: string;
    priceFromLabel: string;
    items: HomeService[];
    link: HomeLink;
  };
  product: {
    tag: string;
    title: string;
    paragraphs: string[];
    whyItMatters: { lead: string; text: string };
    image: { src: string; width: number; height: number; alt: string };
    link: HomeLink;
  };
  testimonial: {
    title: string;
    quote: string;
    author: string;
    role: string;
    company: string;
    followUp: string;
  };
  process: {
    title: string;
    steps: { title: string; text: string }[];
    link: HomeLink;
  };
  cta: {
    title: string;
    text: string;
    primary: HomeLink;
    whatsapp: HomeLink;
  };
};

// Título y precio salen de /servicios para que nunca se desincronicen: si
// cambia un precio, cambia en un solo sitio. El «para quién» es propio de la
// portada porque aquí va resumido.
function homeService(id: string, forWhom: string): HomeService {
  const service = servicesPage.services.find((item) => item.id === id);
  const priceFrom = service && getStartingPrice(service);
  // Si alguien renombra un id o deja un servicio sin precio, el build falla
  // aquí en vez de publicar una tarjeta vacía.
  if (!service || !priceFrom) {
    throw new Error(`Servicio sin precio de entrada en /servicios: ${id}`);
  }
  return { title: service.title, priceFrom, forWhom, href: `/servicios#${id}` };
}

export const homePage: HomePage = {
  metadata: {
    title: "InnovaWebb | Desarrollo web, software a medida, apps e IA en Colombia",
    description:
      "Construimos sitios con Next.js, software a medida, apps Android y automatización con IA. Desde Bucaramanga, en remoto para toda Colombia. Diagnóstico gratuito.",
  },

  hero: {
    tag: "Bucaramanga · Trabajamos en remoto para toda Colombia",
    title: "Construimos. No ensamblamos.",
    subtitle:
      "Desarrollo web, software a medida, apps móviles y automatización con IA. Con las mismas herramientas que usan las empresas de tecnología — no con plantillas.",
    primaryCta: { label: "Pide un diagnóstico gratuito", href: "/contacto" },
    secondaryCta: { label: "Conoce FixTrack Pro", href: "/productos/fixtrack-pro" },
  },

  proof: {
    title: "Cifras que puedes comprobar",
    stats: [
      {
        // Es el mínimo de las ocho páginas públicas, nunca el máximo ni el
        // promedio: quien lo compruebe en cualquier página debe ver esto o más.
        value: "97",
        label: "Rendimiento en Lighthouse de Google de la página más lenta de este sitio. Verifícalo ahora",
      },
      { value: "17 días", label: "Del primer commit a producción en nuestro propio producto" },
      { value: "90+", label: "Órdenes de trabajo reales emitidas por un cliente en FixTrack Pro" },
    ],
    closing:
      "No vendemos horas ni promesas. Vendemos sistemas en producción, con números que puedes comprobar.",
  },

  difference: {
    title: "La mayoría de agencias ensambla.",
    paragraphs: [
      "Casi todo el software para empresas pequeñas se arma con la misma plantilla, el mismo constructor y los mismos complementos. Funciona hasta que el negocio crece — y entonces es lento, difícil de cambiar e imposible de medir.",
      [
        "Nosotros trabajamos con ",
        { strong: "Next.js, React, Node.js, PostgreSQL y arquitecturas en la nube" },
        ". No es un detalle para presumir: es la razón por la que nuestros sistemas cargan en segundos, se extienden sin rehacerlos y se miden desde el primer día.",
      ],
    ],
    pillars: [
      {
        title: "Rápido de verdad",
        text: "Sistemas que cargan en menos de dos segundos, también en datos móviles.",
      },
      {
        title: "Medible",
        text: "Analítica y trazabilidad desde el día uno. Sabes de dónde viene cada contacto.",
      },
      {
        title: "Tuyo",
        text: "Dominio, servidores, código y datos a tu nombre. Si te vas, te llevas todo.",
      },
    ],
    personalNote:
      "Somos un equipo pequeño y remoto, y eso es parte de la propuesta: hablas con quien construye, no con un intermediario.",
  },

  services: {
    title: "Cuatro servicios. Uno solo si es lo que necesitas.",
    priceFromLabel: "Desde",
    items: [
      homeService(
        "desarrollo-web",
        "Empresas cuyo sitio es lento, no aparece en Google o no las representa.",
      ),
      homeService(
        "software-a-medida",
        "Procesos propios que ya no caben en hojas de cálculo y WhatsApp.",
      ),
      homeService(
        "apps-moviles",
        "Trabajo que ocurre lejos de un escritorio: campo, bodega, ruta.",
      ),
      homeService(
        "ia-y-automatizacion",
        "Tareas que se repiten todos los días y consumen horas.",
      ),
    ],
    link: { label: "Ver todos los servicios y lo que incluye cada uno", href: "/servicios" },
  },

  product: {
    tag: "Producto propio · En producción desde julio de 2026",
    title: "No solo ejecutamos proyectos. También construimos los nuestros.",
    paragraphs: [
      "FixTrack Pro es una plataforma de gestión para empresas que mandan técnicos a donde está el equipo. La construimos nosotros, la mantenemos nosotros y hay una empresa operando con ella todos los días.",
      "Cada equipo lleva una etiqueta con código QR: el técnico la escanea, ve todo el historial y levanta o actualiza la orden en el sitio, incluso sin señal. Las fotos, los repuestos y la firma del cliente se agregan cuando hay conexión.",
    ],
    whyItMatters: {
      lead: "Por qué importa esto para ti:",
      text: "cualquiera puede decir que sabe construir software. Nosotros tenemos uno funcionando, con un cliente que paga y números que puedes verificar.",
    },
    image: {
      src: "/productos/fixtrack-pro/dashboard.png",
      width: 1920,
      height: 1205,
      alt: "Panel principal de FixTrack Pro con órdenes activas, cartera por cobrar y actividad reciente",
    },
    link: { label: "Conoce FixTrack Pro", href: "/productos/fixtrack-pro" },
  },

  testimonial: {
    title: "Lo que dice el primer cliente",
    quote:
      "Llevamos meses usando la plataforma para el control de clientes y la parte contable, para saber cuánto queda en cada trabajo. El técnico de campo levanta las órdenes y yo las veo en tiempo real desde la administración. Ahora sé qué se le hizo a cada equipo en la última visita sin preguntarle a nadie. Me ha ahorrado tiempo y me dio control sobre mis clientes y mis trabajos.",
    author: "Jhon Rangel",
    role: "Representante legal y administrador",
    company: "TAELCO SYSTEMS S.A.S.",
    followUp: "¿Quieres confirmarlo antes de decidir? Te organizamos una llamada con él.",
  },

  process: {
    title: "Cuatro fases, sin sorpresas en el camino.",
    steps: [
      { title: "Diagnóstico", text: "Analizamos tu operación. Gratuito y sin compromiso." },
      { title: "Propuesta", text: "Alcance cerrado por escrito, con cronograma e inversión." },
      {
        title: "Construcción",
        text: "Entregas parciales que puedes revisar mientras se construye.",
      },
      {
        title: "Puesta en marcha",
        text: "Publicamos, capacitamos y acompañamos los primeros días.",
      },
    ],
    link: { label: "Ver el proceso completo", href: "/proceso" },
  },

  cta: {
    title: "Empecemos por el diagnóstico. Es gratis.",
    text: "Escríbenos y en pocos días tendrás un informe con el estado real de tu operación y una recomendación concreta de por dónde empezar. Sin compromiso y sin discurso de venta — aunque la conclusión sea que todavía no nos necesitas.",
    primary: { label: "Pide un diagnóstico", href: "/contacto" },
    whatsapp: { label: `WhatsApp ${contactPhone}`, href: whatsappUrlWithText(whatsappMessages.home) },
  },
};

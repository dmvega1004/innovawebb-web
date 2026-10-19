// Contenido de la página /desarrollo-web-bucaramanga, separado de la presentación.
// Fuente: content/borradores/desarrollo-web-bucaramanga.md.
//
// ⚠️ Esta página y /servicios responden a búsquedas distintas: /servicios dice
// qué vendemos y cuánto cuesta; esta, cómo es trabajar con nosotros aquí. Si
// se le añade catálogo o tablas de precios, las dos compiten y ninguna
// posiciona. Por eso solo cita un precio, y lo lee de /servicios.

import { whatsappUrlWithText } from "@/content/contacto";
import type { AnswerBlock } from "@/content/nosotros";
import type { RichText } from "@/content/rich-text";
import { domainYearlyPrice, getStartingPrice, servicesPage } from "@/content/servicios";
import { whatsappMessages } from "@/content/whatsapp";

// Los plazos se muestran en pareja con el nombre del nivel, y salen de
// /servicios igual que los precios: esta página no inventa ninguno.
export type LocalAnswerBlock =
  | AnswerBlock
  | { type: "timelines"; items: { name: string; timeline: string }[] };

export type LocalQuestion = {
  id: string;
  question: string;
  answer: LocalAnswerBlock[];
  link?: { label: string; href: string };
};

type PageLink = { label: string; href: string };

export type WebBucaramangaPage = {
  metadata: { title: string; description: string };
  // Nombre de la página en las migas de pan. No está en el menú, así que no
  // puede salir de getNavLink(); sale de aquí, como en /privacidad.
  breadcrumb: string;
  hero: { tag: string; title: string; intro: string; primary: PageLink; whatsapp: PageLink };
  clients: {
    title: string;
    intro: string;
    listIntro: string;
    sectors: { title: string; text: string }[];
    closing: string;
    link: PageLink;
  };
  questions: { title: string; items: LocalQuestion[] };
  options: { title: string; items: { title: string; text: RichText[] }[] };
  cta: { title: string; text: string[]; primary: PageLink; whatsapp: PageLink };
};

// Si alguien renombra el id o le quita el precio al servicio, el build falla
// aquí en vez de publicar «desde undefined».
const webService = servicesPage.services.find((service) => service.id === "desarrollo-web");
const webPriceFrom = webService && getStartingPrice(webService);
if (!webService || !webPriceFrom) {
  throw new Error("Servicio sin precio de entrada en /servicios: desarrollo-web");
}

const whatsappHref = whatsappUrlWithText(whatsappMessages.webBucaramanga);

export const webBucaramangaPage: WebBucaramangaPage = {
  metadata: {
    title: "Desarrollo web en Bucaramanga, con reuniones en persona | InnovaWebb",
    description:
      "Sitios y tiendas en línea para empresas de Bucaramanga, Floridablanca, Girón y Piedecuesta. Lo que preguntan antes de contratar: plazos, pagos, reuniones y qué queda a tu nombre.",
  },

  breadcrumb: "Desarrollo web en Bucaramanga",

  hero: {
    tag: "Desarrollo web · Bucaramanga y área metropolitana",
    title: "Desarrollo web en Bucaramanga, con quien puedes sentarte a hablar.",
    intro:
      "Construimos sitios y tiendas en línea para empresas de Bucaramanga, Floridablanca, Girón y Piedecuesta. Con las mismas herramientas que usan las empresas de tecnología, no con plantillas — y con reuniones presenciales cuando hacen falta.",
    primary: { label: "Pide un diagnóstico gratuito", href: "/contacto" },
    whatsapp: { label: "Escríbenos por WhatsApp", href: whatsappHref },
  },

  clients: {
    title: "Negocios de Santander que ya funcionan",
    intro:
      "No trabajamos con ideas en servilleta. Trabajamos con empresas que ya tienen clientes, ya facturan y ya hacen bien su trabajo — y que en internet no se ven como son.",
    listIntro: "Hasta hoy hemos construido para:",
    sectors: [
      {
        title: "Mantenimiento técnico y automatización.",
        text: "TAELCO SYSTEMS llevaba seis años instalando portones, control de acceso y sistemas eléctricos en el área metropolitana sin tener sitio web. Hoy vende equipos en línea y administra todo desde su propio panel.",
      },
      {
        title: "Préstamos y recaudo.",
        text: "Una empresa de ventas a crédito que necesitaba que su cobrador registrara cada abono en la calle, en el momento, con evidencia.",
      },
      {
        title: "Comercio por internet.",
        text: "Negocios que venden desde redes sociales y llegan a un techo: sin catálogo propio, cada venta empieza de cero en una conversación de WhatsApp.",
      },
    ],
    closing:
      "Si tu negocio se parece a alguno de esos, probablemente ya conocemos tu problema antes de que nos lo cuentes.",
    link: { label: "Mira los casos completos", href: "/casos" },
  },

  questions: {
    title: "Lo que preguntan antes de contratar",
    items: [
      {
        id: "cuanto-cuesta",
        question: "¿Cuánto cuesta en total?",
        answer: [
          {
            type: "paragraph",
            text: "Depende de lo que necesites, y por eso publicamos los tres niveles con su precio en lugar de pedirte que escribas para saberlo.",
          },
          {
            type: "paragraph",
            text: [
              "Un sitio web empieza ",
              { strong: `desde ${webPriceFrom}` },
              ". El valor exacto sale del diagnóstico, que es gratuito, y queda ",
              { strong: "cerrado por escrito antes de empezar a construir" },
              ". No hay facturas que crecen mientras avanza el proyecto.",
            ],
          },
          {
            type: "paragraph",
            text: [
              "Una cosa más: operamos como persona natural ",
              { strong: "no responsable de IVA" },
              ". El valor que ves es el valor final, sin impuestos adicionales encima.",
            ],
          },
        ],
        link: { label: "Ver los tres niveles y qué incluye cada uno", href: "/servicios#desarrollo-web" },
      },
      {
        id: "cuanto-se-demora",
        question: "¿Cuánto se demora?",
        answer: [
          {
            type: "timelines",
            items: webService.tiers.map((tier) => ({ name: tier.name, timeline: tier.timeline })),
          },
          {
            type: "paragraph",
            text: [
              "Y el dato que casi nadie dice: ",
              { strong: "el reloj empieza cuando el contenido está listo" },
              ", no cuando se firma. Los textos, las fotos y la información de tu negocio los tienes tú, y es lo que más retrasa un proyecto.",
            ],
          },
          {
            type: "paragraph",
            text: "En el diagnóstico te decimos qué necesitamos de tu parte y cuándo, para que no te tome por sorpresa.",
          },
        ],
      },
      {
        id: "pago",
        question: "¿Tengo que pagar todo por adelantado?",
        answer: [
          {
            type: "paragraph",
            text: [
              "No. Se trabaja con ",
              { strong: "un anticipo del 50%" },
              " y el resto ",
              { strong: "contra entrega" },
              ", cuando el sitio está funcionando y lo has revisado.",
            ],
          },
          {
            type: "paragraph",
            text: "Si el proyecto es largo, se divide por fases: cada fase termina con algo que puedes ver y revisar, y se paga al cerrarla. Así ninguno de los dos queda expuesto.",
          },
          {
            type: "paragraph",
            text: ["Los pagos son por ", { strong: "transferencia bancaria" }, "."],
          },
        ],
      },
      {
        id: "si-no-me-gusta",
        question: "¿Y si no me gusta cómo va quedando?",
        answer: [
          { type: "paragraph", text: "Lo vas a ver antes de que sea tarde." },
          {
            type: "paragraph",
            text: [
              "No entregamos un sitio terminado el último día a ver si gusta. Entregamos por partes desde las primeras semanas, así que ",
              { strong: "corriges el rumbo cuando corregir todavía es barato" },
              ". Si algo no te convence en la semana dos, se cambia en la semana dos.",
            ],
          },
        ],
        link: { label: "Cómo trabajamos, fase por fase", href: "/proceso" },
      },
      {
        id: "en-persona",
        question: "¿Quién me va a atender? ¿Puedo reunirme en persona?",
        answer: [
          {
            type: "paragraph",
            text: "Sí, y es la razón principal para trabajar con alguien de aquí.",
          },
          {
            type: "paragraph",
            text: [
              "Las reuniones se hacen ",
              { strong: "en tu oficina, en una cafetería o por videollamada" },
              " — lo que te quede mejor. Estamos en Bucaramanga y atendemos el área metropolitana: Floridablanca, Girón y Piedecuesta.",
            ],
          },
          {
            type: "paragraph",
            text: [
              "Y hablas siempre ",
              { strong: "con quien escribe el código" },
              ". Somos un equipo pequeño y no hay una capa de gestión traduciendo entre tú y el proyecto.",
            ],
          },
        ],
      },
      {
        // ⚠️ PENDIENTE en el borrador: confirmar que el panel de edición
        // aplica también a la tienda. /servicios solo lo dice del corporativo.
        id: "editarlo-yo",
        question: "¿El sitio lo puedo editar yo o dependo de ustedes?",
        answer: [
          {
            type: "paragraph",
            text: [
              "Depende del nivel que elijas: ",
              { strong: "el sitio corporativo y la tienda en línea incluyen panel de edición" },
              ", para que cambies textos, fotos, productos y precios sin llamarnos.",
            ],
          },
          {
            type: "paragraph",
            text: [
              "Y en todos los niveles va ",
              { strong: "capacitación a tu equipo" },
              ". Un sitio que el dueño no puede actualizar envejece en semanas — lo aprendimos construyendo para TAELCO y desde entonces es una regla.",
            ],
          },
        ],
      },
      {
        id: "despues-de-entregar",
        question: "¿Qué pasa después de entregar?",
        answer: [
          {
            type: "paragraph",
            text: ["Los primeros ", { strong: "30 días van en garantía" }, ", sin costo: si aparece algo, se corrige."],
          },
          {
            type: "paragraph",
            text: [
              "Después puedes tomar soporte mensual desde ",
              { strong: servicesPage.support.priceFrom },
              ", que incluye correcciones, actualizaciones de seguridad, respaldos verificados y una bolsa de horas para mejoras pequeñas. ",
              { strong: "Sin permanencia" },
              ": se renueva mes a mes.",
            ],
          },
          { type: "paragraph", text: "O puedes no tomarlo. El sitio es tuyo y funciona igual." },
        ],
      },
      {
        id: "a-mi-nombre",
        question: "¿El dominio y el hosting quedan a mi nombre?",
        answer: [
          {
            type: "paragraph",
            text: [
              "Sí, siempre. ",
              { strong: "El dominio, el alojamiento y los accesos van a tu nombre y los pagas tú" },
              ` — ${domainYearlyPrice} al año el dominio, y el alojamiento de un sitio como estos suele quedar en el plan gratuito.`,
            ],
          },
          {
            type: "paragraph",
            text: ["Al cierre del proyecto ", { strong: "te transferimos el código" }, " a tu propia cuenta."],
          },
          {
            type: "paragraph",
            text: "Que un proveedor sea el único que puede tocar tu sitio no es fidelidad: es dependencia. Si un día quieres irte, te llevas todo y no tienes que pedirnos permiso.",
          },
        ],
      },
    ],
  },

  options: {
    title: "Tienes cuatro opciones. Te las decimos todas.",
    items: [
      {
        title: "Una agencia de Bogotá",
        text: [
          "Tienen más gente y más años. Pero vas a hablar con un ejecutivo de cuenta, no con quien construye, y una reunión presencial es un viaje.",
          [{ strong: "Con nosotros te sientas con el desarrollador" }, ", en tu oficina si quieres."],
        ],
      },
      {
        title: "Un freelance de una plataforma",
        text: [
          "Más barato, y a veces funciona. El riesgo no es la calidad: es la continuidad. Si desaparece a mitad de camino, o seis meses después cuando necesitas un cambio, no hay a quién llamar.",
          [
            { strong: "Nosotros somos un equipo pequeño con nombre, dirección fiscal y NIT" },
            ", y el código queda a tu nombre justamente para que nunca dependas de una sola persona.",
          ],
        ],
      },
      {
        title: "Una plantilla, o alguien que sabe de WordPress",
        text: [
          [
            "Es la opción más rápida y más barata, y para algunos negocios ",
            { strong: "es la correcta" },
            ". Si lo que necesitas es una página sencilla de presencia y tienes un presupuesto pequeño, decírtelo nos ahorra tiempo a los dos.",
          ],
          "Lo que no hace una plantilla es sostener el crecimiento. Funciona hasta que el negocio crece, y entonces es lenta, difícil de cambiar e imposible de medir.",
        ],
      },
      {
        title: "Nosotros",
        text: [
          "Construimos con Next.js y React, lo mismo que usan las empresas de tecnología. No porque suene bien, sino porque es la razón de que estos sitios carguen en segundos y se puedan extender sin rehacerlos.",
          [
            { strong: "Y puedes comprobarlo ahora mismo:" },
            " este sitio puntúa ",
            { strong: "97 en rendimiento y 100 en accesibilidad" },
            " en Lighthouse de Google, en su página más lenta. Mídelo tú.",
          ],
        ],
      },
    ],
  },

  cta: {
    title: "El diagnóstico es gratuito y no tiene letra pequeña.",
    text: [
      "Cuéntanos qué tienes y qué necesitas. En pocos días recibes un informe con el estado real de tu sitio —velocidad, posiciones, errores— y una recomendación concreta de por dónde empezar.",
      "Sin compromiso y sin discurso de venta, aunque la conclusión sea que todavía no nos necesitas.",
    ],
    primary: { label: "Pide un diagnóstico", href: "/contacto" },
    whatsapp: { label: "Escríbenos por WhatsApp", href: whatsappHref },
  },
};

// Contenido de la página /nosotros, separado de la presentación.
// Fuente: content/borradores/nosotros.md.
//
// ⚠️ Antes de editar un texto, relee las ocho restricciones de veracidad del
// comentario de cabecera del borrador. Las que más fácil se rompen: David es
// ingeniero electrónico (nunca «de software»), la respuesta es en menos de 24
// horas hábiles y el código se transfiere al cierre, en futuro.

import { getCaseStudy, type CaseImage } from "@/content/casos";
import { contactEmail } from "@/content/contacto";
import { legalCity, legalName, taxId } from "@/content/legal";
import { fixtrackPro } from "@/content/productos/fixtrack-pro";
import type { RichText } from "@/content/rich-text";

export type TeamRole = { title: string; description: string };

export type WorkItem = {
  name: string;
  summary: string;
  image: CaseImage;
  link: { label: string; href: string };
};

// Las respuestas mezclan párrafos y listas con negritas. Cada bloque dice qué
// es con «type», como en casos.ts y privacidad.ts.
export type AnswerBlock =
  | { type: "paragraph"; text: RichText }
  | { type: "list"; items: RichText[] };

export type FaqItem = { id: string; question: string; answer: AnswerBlock[] };

export type LegalItem = { term: string; value: string; href?: string };

export type AboutPage = {
  metadata: { title: string; description: string };
  hero: { tag: string; title: string; intro: string };
  team: { title: string; intro: string; roles: TeamRole[]; closing: string };
  // El único bloque en primera persona del singular del sitio.
  letter: {
    title: string;
    paragraphs: string[];
    signature: { name: string; role: string };
    // Retrato de David, pendiente. Cuadrado o vertical: la página lo coloca
    // al lado del texto sin más cambios. Mientras no exista, no se pinta nada.
    portrait?: CaseImage;
  };
  work: { title: string; intro: string; items: WorkItem[] };
  faq: { title: string; items: FaqItem[] };
  legal: { title: string; items: LegalItem[]; note: string };
  cta: { title: string; text: string; label: string; href: string };
};

// La imagen y el enlace de cada caso salen de su propia ficha: si el slug
// cambia o el caso desaparece, el build falla aquí en vez de publicar un
// enlace roto.
function caseWorkItem(slug: string, summary: string): WorkItem {
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) {
    throw new Error(`No existe el caso «${slug}» en src/content/casos.ts`);
  }
  return {
    name: caseStudy.name,
    summary,
    image: caseStudy.card.image,
    link: { label: "Ver el caso", href: `/casos/${slug}` },
  };
}

export const aboutPage: AboutPage = {
  metadata: {
    title: "Quiénes somos: tres personas, tres oficios | InnovaWebb",
    description:
      "Un equipo pequeño que construye software a medida, sitios web y apps móviles desde Bucaramanga. Hablas siempre con quien escribe el código.",
  },

  hero: {
    tag: "Quiénes somos",
    title: "Un ingeniero electrónico, un socio y un especialista en datos.",
    intro:
      "Somos un equipo pequeño que construye software a medida, sitios web y aplicaciones móviles desde Bucaramanga, en remoto para toda Colombia. Lo suficientemente pequeño para que hables siempre con quien escribe el código.",
  },

  // ⚠️ Solo roles, sin nombres: el socio y el desarrollador backend todavía
  // no han autorizado que se publiquen.
  team: {
    title: "Tres personas, tres oficios",
    intro:
      "No somos una agencia grande y no intentamos parecerlo. Somos tres, y cada uno hace una cosa:",
    roles: [
      {
        // «Electrónico», aquí y en el titular: «ingeniero» a secas, en una
        // agencia de software, insinúa un título que David no tiene.
        title: "Ingeniero electrónico al frente del desarrollo",
        description:
          "Diseña la arquitectura y escribe el código del proyecto. Es con quien hablas desde el primer correo hasta la entrega.",
      },
      {
        title: "Socio en la parte comercial",
        description: "Propuestas, seguimiento y relación con el cliente.",
      },
      {
        title: "Especialista en backend y bases de datos",
        description:
          "Colabora en los proyectos donde los datos son el núcleo: modelo, consultas y rendimiento.",
      },
    ],
    closing:
      "Que seamos pocos tiene una consecuencia concreta: cuando preguntas algo técnico, te responde quien lo construyó. No hay una capa de gestión traduciendo entre tú y el código.",
  },

  letter: {
    title: "Te escribe David",
    paragraphs: [
      "Soy ingeniero electrónico. Antes de dedicarme al software trabajaba con prototipos electrónicos y programación de microcontroladores, en C++ y Python — sistemas donde la memoria es poca, el tiempo cuenta y un error no se arregla recargando la página.",
      "Hace unos dos años pasé al desarrollo de software. Empecé haciendo una landing page para la empresa en la que trabajaba y me metí de lleno. Hoy construyo con Next.js, React, TypeScript y arquitecturas en la nube.",
      "Monté InnovaWebb por una razón sencilla: hay negocios pequeños y medianos que hacen bien su trabajo durante años y no existen en internet. TAELCO llevaba seis años instalando portones y sistemas eléctricos sin una página propia. Eso es lo que me interesa arreglar.",
      "No tengo título de ingeniero de software y no lo necesito para decirte lo que sé hacer: lo que he construido está publicado en este sitio, con sus decisiones técnicas y sus límites.",
    ],
    // InnovaWebb opera como persona natural: quien firma es la razón social.
    signature: { name: legalName, role: "Desarrollo" },
  },

  work: {
    title: "Mira el trabajo, no el discurso",
    intro:
      "Tres proyectos, tres tipos de problema distintos. Cada uno está contado completo —con lo que se decidió y lo que se dejó fuera— en su propia ficha.",
    items: [
      caseWorkItem("taelco", "tienda en línea y panel de gestión"),
      caseWorkItem("conta", "app de recaudo en terreno para Android e iOS"),
      {
        name: "FixTrack Pro",
        summary: "nuestro producto propio, en uso diario",
        image: fixtrackPro.overview.image,
        link: { label: "Conócelo", href: "/productos/fixtrack-pro" },
      },
    ],
  },

  faq: {
    title: "Lo que preguntarías si estuviéramos frente a frente",
    items: [
      {
        id: "si-desaparecen",
        question: "¿Qué pasa con mi proyecto si ustedes desaparecen?",
        answer: [
          { type: "paragraph", text: "Es la pregunta correcta y casi nadie la hace en voz alta." },
          {
            type: "paragraph",
            text: ["Por eso ", { strong: "nada de lo tuyo queda atado a nosotros" }, ":"],
          },
          {
            type: "list",
            items: [
              [
                { strong: "El dominio y el alojamiento van a tu nombre" },
                ", pagados por ti y con tus accesos. Si mañana quieres irte, no tienes que pedirnos permiso.",
              ],
              // ⚠️ En futuro: la práctica de traspaso se está adoptando ahora.
              [
                { strong: "El código te lo transferimos al cierre del proyecto" },
                ", a tu propia cuenta de GitHub. Es tuyo.",
              ],
              [
                { strong: "Documentamos lo que entregamos" },
                ", para que otro desarrollador pueda continuarlo sin empezar de cero.",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "Que un proveedor sea el único que puede tocar tu sistema no es fidelidad: es dependencia. No trabajamos así.",
          },
        ],
      },
      {
        id: "que-no-hacen",
        question: "¿Qué NO hacen?",
        answer: [
          {
            type: "list",
            items: [
              [{ strong: "Diseño gráfico." }, " No hacemos logos, piezas ni identidad visual."],
              [
                { strong: "Redes sociales y pauta." },
                " No gestionamos cuentas ni campañas de publicidad.",
              ],
              [
                { strong: "Plantillas." },
                " Si lo que buscas es un sitio armado con una plantilla barata, hay quien lo hace más rápido y más barato que nosotros.",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "Decirte esto por adelantado te ahorra una reunión y a nosotros una propuesta que no encaja.",
          },
        ],
      },
      {
        id: "cuanto-responden",
        question: "¿En cuánto responden?",
        answer: [
          {
            type: "paragraph",
            text: [
              { strong: "En menos de 24 horas hábiles." },
              " Por correo o por WhatsApp, lo que prefieras.",
            ],
          },
          {
            type: "paragraph",
            text: "Hacemos reuniones cuando hacen falta, presenciales si estás en Bucaramanga y virtuales si no. Lo que se puede resolver por escrito, lo resolvemos por escrito: queda registro y no le quita la mañana a nadie.",
          },
        ],
      },
      {
        id: "fuera-de-bucaramanga",
        question: "¿Trabajan con clientes fuera de Bucaramanga?",
        answer: [
          {
            type: "paragraph",
            text: "Sí. Trabajamos en remoto para toda Colombia. La ciudad importa para las reuniones presenciales, no para el proyecto.",
          },
        ],
      },
    ],
  },

  // ⚠️ Sin dirección: es un domicilio particular.
  legal: {
    title: "Datos legales",
    items: [
      { term: "Razón social", value: legalName },
      { term: "NIT", value: taxId },
      { term: "Ciudad", value: legalCity },
      { term: "Correo", value: contactEmail, href: `mailto:${contactEmail}` },
    ],
    note: `InnovaWebb es el nombre comercial bajo el que opera ${legalName} como persona natural.`,
  },

  cta: {
    title: "¿Hablamos de lo tuyo?",
    text: "Cuéntanos qué necesitas y te decimos con honestidad si podemos ayudarte, cuánto costaría y cuánto tardaría. Si no somos los indicados, te lo decimos también.",
    label: "Pide un diagnóstico gratuito",
    href: "/contacto",
  },
};

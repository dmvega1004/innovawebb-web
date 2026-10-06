// Contenido de la página /proceso, separado de la presentación.
// Fuente: content/borradores/proceso.md.

import type { RichText } from "@/content/rich-text";

export type ProcessPhase = {
  id: string;
  title: string;
  whatHappens: string;
  // Lo que el cliente tiene en la mano al cerrar la fase: es la promesa de la
  // página, así que la presentación lo destaca.
  deliverable: RichText;
  // Aclaración opcional que va dentro del mismo bloque, debajo de lo entregado.
  deliverableNote?: string;
  // Cada fase cierra con un bloque propio (coste, alcance, lo que pedimos...).
  note: { title: string; text: string };
};

export type ProcessPage = {
  metadata: { title: string; description: string };
  hero: { title: string; intro: string };
  labels: { phase: string; whatHappens: string; deliverable: string };
  phases: ProcessPhase[];
  commitments: { title: string; items: string[]; closing: string };
  cta: { label: string; href: string };
};

export const processPage: ProcessPage = {
  metadata: {
    title: "Cómo trabajamos: del diagnóstico a la puesta en marcha | InnovaWebb",
    description:
      "Cuatro fases: diagnóstico gratuito, propuesta con alcance cerrado por escrito, construcción por entregas parciales y puesta en marcha acompañada. Todo queda a tu nombre.",
  },

  hero: {
    title: "Cuatro fases, sin sorpresas en el camino.",
    intro:
      "Sabes en todo momento en qué punto está el proyecto, qué falta y qué se decidió. Cada fase termina con algo concreto que puedes revisar — no con un informe de avance.",
  },

  labels: {
    phase: "Fase",
    whatHappens: "Qué pasa",
    deliverable: "Qué recibes",
  },

  phases: [
    {
      id: "diagnostico",
      title: "Diagnóstico",
      whatHappens:
        "Analizamos tu operación y lo que ya tienes funcionando. Si hay sitio web, medimos velocidad, posiciones y errores. Si el problema es un proceso interno, lo recorremos contigo tal como ocurre, no como está escrito en un manual.",
      deliverable:
        "Un informe con los hallazgos ordenados por impacto, y una recomendación de por dónde empezar.",
      note: {
        title: "Lo que esta fase cuesta",
        text: "Nada. Es gratuita y sin compromiso. Si la conclusión es que todavía no necesitas contratarnos, te lo decimos.",
      },
    },
    {
      id: "propuesta",
      title: "Propuesta",
      whatHappens:
        "Definimos qué se construye, con qué presupuesto y en qué orden. Solo entra lo que aporta a un objetivo declarado: nada por costumbre ni porque «todos lo tienen».",
      deliverable:
        "Una propuesta con el alcance cerrado por escrito —lo que incluye y lo que no—, el cronograma, la inversión y cómo vamos a medir si funcionó.",
      note: {
        title: "Por qué el alcance va por escrito",
        text: "Es lo que evita la discusión de «yo creí que esto estaba incluido» tres semanas después. Protege a los dos.",
      },
    },
    {
      id: "construccion",
      title: "Construcción",
      whatHappens:
        "Desarrollamos por entregas parciales, no de una sola vez al final. Ves avances reales mientras se construye y puedes corregir el rumbo a tiempo, cuando corregir todavía es barato.",
      deliverable:
        "Acceso a una versión de prueba desde las primeras semanas, y al terminar, el sistema en producción con la medición conectada.",
      note: {
        title: "Qué necesitamos de ti",
        text: "Acceso a tus cuentas actuales si existen, tus textos e imágenes, y disponibilidad para revisar las entregas. Un proyecto se atrasa mucho más por contenido que falta que por código que no sale.",
      },
    },
    {
      id: "puesta-en-marcha",
      title: "Puesta en marcha y evolución",
      whatHappens:
        "Publicamos, acompañamos los primeros días de uso real y resolvemos lo que aparece cuando el sistema sale al mundo — que nunca es lo que se esperaba.",
      deliverable: [
        "Capacitación a tu equipo, los accesos a tu nombre, y la ",
        { strong: "primera medición" },
        " de los números que acordamos seguir.",
      ],
      deliverableNote:
        "El seguimiento periódico a partir de ahí es parte del plan de soporte, que es opcional y se contrata aparte.",
      note: {
        title: "Lo que no hacemos",
        text: "Entregar y desaparecer. La primera versión nunca es la definitiva, y el valor de estos sistemas aparece en el segundo y el tercer mes.",
      },
    },
  ],

  commitments: {
    title: "Lo que no vas a encontrar aquí",
    items: [
      "Plazos inventados para cerrar la venta",
      "Alcance que se amplía sin que cambie el precio, ni al revés",
      "«Resultados garantizados» — nadie puede garantizarlos y quien lo promete miente",
      "Que te quedes sin acceso a tu propio dominio, tu hosting o tu base de datos",
    ],
    closing:
      "Todo lo que construimos queda a tu nombre: dominio, servidores, código y datos. Si algún día decides trabajar con otro, te llevas todo.",
  },

  cta: {
    label: "Empecemos por el diagnóstico",
    href: "/contacto",
  },
};

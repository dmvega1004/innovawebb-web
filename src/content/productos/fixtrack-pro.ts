// Contenido de la página de FixTrack Pro, separado de la presentación.
// La página solo lee de aquí: para cambiar un texto no hace falta tocar el JSX.

export type ProductImage = {
  src: string;
  srcDark?: string;
  width: number;
  height: number;
  alt: string;
  // Pie de foto visible; el alt solo lo leen los lectores de pantalla.
  caption?: string;
};

export type ProductStep = {
  title: string;
  description: string;
  image: ProductImage;
};

export type ProductFeature = {
  title: string;
  description: string;
  images: ProductImage[];
};

export type ProductStat = {
  value: string;
  label: string;
};

export type ProductPage = {
  metadata: { title: string; description: string };
  hero: {
    logo: ProductImage;
    tag: string;
    title: string;
    subtitle: string;
    image: ProductImage;
  };
  overview: {
    title: string;
    description: string;
    modules: string[];
    image: ProductImage;
  };
  problem: {
    title: string;
    quote: string;
    quoteAuthor: string;
    quoteAuthorContext: string;
    costs: string[];
  };
  stats: { title: string; items: ProductStat[] };
  steps: { title: string; items: ProductStep[] };
  features: { title: string; items: ProductFeature[] };
  ai: {
    title: string;
    intro: string;
    quote: string;
    decisions: string[];
  };
  testimonial: {
    title: string;
    quote: string;
    author: string;
    role: string;
    company: string;
  };
  technology: { title: string; items: string[] };
  cta: { title: string; text: string; label: string; href: string };
};

const imageBase = "/productos/fixtrack-pro";

export const fixtrackPro: ProductPage = {
  metadata: {
    title: "FixTrack Pro: órdenes de servicio con QR y firma en sitio | InnovaWebb",
    description:
      "Producto propio de InnovaWebb para empresas de mantenimiento: historial por equipo con etiqueta QR, órdenes desde el celular sin señal y firma del cliente en el sitio. En producción desde julio de 2026.",
  },

  hero: {
    logo: {
      src: `${imageBase}/logo-fixtrack-pro.png`,
      srcDark: `${imageBase}/logo-fixtrack-pro-blanco.png`,
      width: 800,
      height: 184,
      alt: "FixTrack Pro",
    },
    tag: "Producto propio de InnovaWebb · En producción desde julio de 2026",
    title: "El historial de cada equipo, pegado al equipo.",
    subtitle:
      "FixTrack Pro es el sistema de órdenes de servicio para empresas de mantenimiento. Cada equipo lleva una etiqueta QR, el técnico registra el trabajo desde el celular mientras lo hace y el cliente firma antes de que se vaya.",
    image: {
      src: `${imageBase}/hero.jpg`,
      width: 1920,
      height: 1439,
      alt: "Motor eléctrico azul de una motobomba en un cuarto de bombas, con una etiqueta de código QR y los datos del equipo pegada sobre la carcasa.",
    },
  },

  overview: {
    title: "Toda la operación en un solo sistema",
    description:
      "FixTrack Pro es una plataforma SaaS de gestión de mantenimiento y servicio técnico. Reúne en un solo sistema los clientes, sus equipos, las órdenes de trabajo, las cotizaciones, el inventario y la cartera. Y funciona sin señal, porque los cuartos de máquinas no tienen cobertura.",
    modules: ["Clientes", "Equipos", "Órdenes", "Cotizaciones", "Inventario", "Cartera"],
    image: {
      src: `${imageBase}/dashboard.png`,
      width: 1920,
      height: 1205,
      alt: "Panel principal de FixTrack Pro con órdenes activas, cartera por cobrar y actividad reciente",
    },
  },

  problem: {
    title: "El problema",
    quote: "Me pasaba los domingos, o incluso mi tiempo libre, armando informes.",
    quoteAuthor: "David Vega — fundador de InnovaWebb.",
    quoteAuthorContext: "Antes de construir FixTrack Pro, armaba esos informes él mismo.",
    costs: [
      "El informe se escribía de memoria, horas después de la visita. Lo que no se anotó en el momento se perdía.",
      "Ningún equipo tenía historial. Cada visita empezaba de cero, sin saber qué se le hizo la vez anterior.",
      "La numeración de las órdenes vivía en la cabeza de una persona. Si esa persona faltaba, nadie sabía cuál era la siguiente.",
    ],
  },

  stats: {
    title: "En cifras",
    items: [
      { value: "17 días", label: "del primer commit a producción" },
      { value: "90+", label: "órdenes reales emitidas" },
      { value: "+35 horas", label: "recuperadas" },
      { value: "41", label: "migraciones sin pérdida de datos" },
    ],
  },

  steps: {
    title: "Cómo funciona",
    items: [
      {
        title: "El técnico escanea el QR del equipo",
        description:
          "Apunta la cámara a la etiqueta y la app abre la ficha del equipo. Sin buscar por nombre ni por serial.",
        image: {
          src: `${imageBase}/escaneo-qr.png`,
          width: 720,
          height: 1608,
          alt: "Pantalla del celular con el lector de QR abierto y la indicación «Apunta al código QR del equipo».",
        },
      },
      {
        title: "Llena la orden mientras trabaja",
        description:
          "Descripción, diagnóstico, trabajos ejecutados y hallazgos pendientes quedan en la orden durante la visita, no horas después.",
        image: {
          src: `${imageBase}/orden-movil.png`,
          width: 1920,
          height: 1329,
          alt: "Orden de servicio con los campos de descripción, diagnóstico, observaciones y recomendaciones llenos para una falla en una línea de empaque.",
        },
      },
      {
        title: "Todo queda en el historial del equipo",
        description:
          "Cada equipo tiene su ficha: datos, ubicación, código QR y plan de mantenimiento con la fecha de la próxima visita.",
        image: {
          src: `${imageBase}/historial-equipo.png`,
          width: 1920,
          height: 1311,
          alt: "Ficha de una motobomba con marca, modelo, ubicación, código QR y plan de mantenimiento cada 3 meses, con el próximo en 66 días.",
        },
      },
      {
        title: "El cliente firma en el sitio",
        description:
          "Quien recibe el trabajo firma en la pantalla del celular, con su nombre y documento. La orden se cierra antes de salir.",
        image: {
          src: `${imageBase}/firma-cliente.png`,
          width: 716,
          height: 1600,
          alt: "Formulario en el celular con nombre, documento y cargo de quien recibe el trabajo y su firma dibujada en la pantalla.",
        },
      },
      {
        title: "La orden pasa a cobro",
        description:
          "La administración ve lo facturado, lo cobrado, lo pendiente y lo vencido, orden por orden y cliente por cliente.",
        image: {
          src: `${imageBase}/panel-cobros.png`,
          width: 1920,
          height: 1329,
          alt: "Panel de cobros con lo facturado, cobrado, por cobrar y vencido del mes, la lista de órdenes por cobrar y el saldo de cada cliente.",
        },
      },
    ],
  },

  features: {
    title: "Lo que nadie más ofrece",
    items: [
      {
        title: "Una etiqueta QR por equipo",
        description:
          "La etiqueta se imprime desde el sistema y se pega en el equipo. Nadie tiene que recordar su serial ni dónde está instalado.",
        images: [],
      },
      {
        title: "Funciona sin señal",
        description:
          "La app sigue funcionando con los últimos datos descargados y guarda cada operación en cola hasta que vuelve la conexión. El técnico no tiene que salir a buscar señal para cerrar la orden.",
        images: [
          {
            src: `${imageBase}/sin-conexion.png`,
            width: 720,
            height: 1608,
            alt: "Pantalla de inicio del técnico con el aviso «Sin conexión» en la parte superior y sus órdenes asignadas debajo.",
          },
        ],
      },
      {
        title: "Firma en el sitio",
        description:
          "No hay papel que escanear ni firma que perseguir días después. Si el cliente discute un trabajo, su firma está en la orden.",
        images: [],
      },
      {
        title: "El técnico nunca ve precios ni cartera",
        description:
          "Cada rol ve lo que necesita. En la misma orden, el técnico ve repuestos y cantidades; el administrador ve además precios, costo y margen.",
        images: [
          {
            src: `${imageBase}/rol-tecnico.png`,
            width: 1920,
            height: 1329,
            alt: "Orden vista por el técnico: lista de repuestos con SKU y cantidad, sin ninguna columna de precio.",
            caption: "Lo que ve el técnico",
          },
          {
            src: `${imageBase}/rol-administrador.png`,
            width: 1920,
            height: 1205,
            alt: "La misma orden vista por el administrador: repuestos con precio unitario y subtotal, y debajo el costo total y el margen.",
            caption: "Lo que ve el administrador",
          },
        ],
      },
    ],
  },

  ai: {
    title: "Redacción asistida con IA",
    intro:
      "El técnico escribe sus apuntes como le salen en campo. El sistema los convierte en un informe que el cliente entiende.",
    quote:
      "Un hallazgo bien escrito con su consecuencia es una cotización esperando a ser enviada. El mismo hallazgo escrito como «revisar caja» se pierde.",
    decisions: [
      "El modelo no puede escribir ningún dato que no esté en los apuntes del técnico. Redacta mejor, pero no inventa mediciones, repuestos ni diagnósticos.",
      "El estilo de redacción vive en un documento aparte, no en el código. Ajustar el tono de los informes no exige tocar el sistema.",
    ],
  },

  testimonial: {
    title: "Lo que dice el primer cliente",
    quote:
      "Llevamos meses usando la plataforma para el control de clientes y la parte contable, para saber cuánto queda en cada trabajo. El técnico de campo levanta las órdenes y yo las veo en tiempo real desde la administración. Ahora sé qué se le hizo a cada equipo en la última visita sin preguntarle a nadie. Me ha ahorrado tiempo y me dio control sobre mis clientes y mis trabajos.",
    author: "Jhon Rangel",
    role: "Representante legal y administrador",
    company: "TAELCO SYSTEMS S.A.S.",
  },

  technology: {
    title: "Con qué está construido",
    items: [
      "Next.js",
      "React",
      "NestJS",
      "PostgreSQL con Prisma",
      "Capacitor para Android",
      "Arquitectura multiempresa",
      "Funcionamiento sin conexión con cola de operaciones",
    ],
  },

  cta: {
    title: "¿Tus técnicos todavía arman los informes al final del día?",
    text: "Cuéntanos cómo trabajan hoy y te decimos con franqueza si FixTrack Pro les sirve.",
    label: "Hablemos",
    href: "/contacto",
  },
};

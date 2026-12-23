// Contenido de la página /servicios, separado de la presentación.
// Fuente: content/borradores/servicios.md. Para cambiar un precio o un texto
// se edita este archivo; el JSX no se toca.

import type { RichText } from "@/content/rich-text";

export type ServiceTier = {
  name: string;
  description?: string;
  // Precios como texto ya formateado: se muestran tal cual, no se calculan.
  // Sin priceFrom, el nivel no tiene precio de referencia y se cotiza aparte.
  priceFrom?: string;
  timeline: string;
};

export type ComparisonOption = {
  title: string;
  text: string;
  forWhom: string;
  limitationsLabel: string;
  limitations: string;
};

export type AddOn = {
  name: string;
  // Precio ya formateado, como en ServiceTier: se muestra, no se calcula.
  price: string;
  // true cuando el precio depende del tamaño del sitio («Desde»).
  from?: boolean;
  // Lo que va después del precio, si hace falta: «por sección».
  unit?: string;
  description: string;
};

export type Service = {
  // Sirve de ancla en la URL (/servicios#desarrollo-web) y de id del título.
  id: string;
  title: string;
  forWhom: string;
  whatWeBuild: RichText;
  tiers: ServiceTier[];
  tiersNote?: string;
  includedTitle: string;
  included: RichText[];
  excluded: string[];
  // Pone precio a lo que el paquete no trae, para que el precio base se lea
  // como base y no haga falta una reunión para saber cuánto cuesta lo demás.
  // Solo lo tiene desarrollo web: los otros servicios se cotizan completos.
  addOns?: { title: string; intro: string; items: AddOn[] };
  // Responde la objeción del precio en el único servicio donde aparece:
  // los anuncios de sitios baratos no compiten con el software a medida.
  comparison?: { title: string; intro: RichText; options: ComparisonOption[]; close: RichText };
  // Bloque extra que solo tiene IA y automatización; va antes de la prueba.
  approach?: { title: string; text: RichText };
  proof: RichText;
  // Enlace a la página local del servicio. El texto dice por qué ir allí:
  // esa página responde cómo es trabajar con nosotros, no qué cuesta.
  localPage?: { text: string; label: string; href: string };
};

export type ServicesPage = {
  metadata: { title: string; description: string };
  hero: { title: string; intro: string };
  pricingNote: RichText;
  labels: {
    forWhom: string;
    whatWeBuild: string;
    tiers: string;
    excluded: string;
    proof: string;
    priceFrom: string;
    price: string;
    quote: string;
    timeline: string;
  };
  services: Service[];
  support: {
    title: string;
    scope: string;
    description: string;
    priceFrom: string;
    period: string;
    includedTitle: string;
    included: string[];
    guarantee: string;
    noLockIn: { title: string; text: string };
  };
  cta: { title: string; text: string; label: string; href: string };
};

// Va dentro de una frase de «Qué no incluye», y /desarrollo-web-bucaramanga
// la repite: como constante, las dos frases no pueden dar cifras distintas.
export const domainYearlyPrice = "entre $60.000 y $130.000";

// El precio de entrada de un servicio es el del primer nivel que tiene uno;
// los niveles que se cotizan aparte no cuentan. Lo usan /servicios y la portada.
export function getStartingPrice(service: Service): string | undefined {
  return service.tiers.find((tier) => tier.priceFrom)?.priceFrom;
}

export const servicesPage: ServicesPage = {
  metadata: {
    title: "Servicios y precios: web, software a medida, apps e IA | InnovaWebb",
    description:
      "Desarrollo web desde $1.800.000, software a medida desde $12.000.000, apps móviles desde $9.000.000 e IA y automatización desde $3.500.000. Qué incluye cada nivel, qué no y en cuánto tiempo.",
  },

  hero: {
    title: "Cuatro servicios. Uno solo si es lo que necesitas.",
    intro:
      "No vendemos paquetes cerrados. La mayoría de proyectos empieza por uno de estos cuatro y crece desde ahí, cuando hay una razón para crecer. Los precios son de referencia: el valor exacto sale del diagnóstico, que no cuesta nada.",
  },

  pricingNote: [
    "Todas las cifras son valores «desde», en pesos colombianos. InnovaWebb opera como persona natural ",
    { strong: "no responsable de IVA" },
    ": el valor que ves es el valor final, sin impuestos adicionales. El valor exacto sale del diagnóstico y queda cerrado por escrito antes de empezar a construir. Nada de facturas que crecen mientras avanza el proyecto. Un precio que te damos se sostiene 15 días calendario.",
  ],

  // Los seis apartados se titulan igual en los cuatro servicios: la repetición
  // es deliberada, para poder compararlos de un vistazo.
  labels: {
    forWhom: "Para quién es",
    whatWeBuild: "Qué construimos",
    tiers: "Niveles y precio",
    excluded: "Qué no incluye",
    proof: "Cómo lo comprobamos",
    priceFrom: "Desde",
    price: "Precio",
    quote: "Cotización",
    timeline: "Plazo",
  },

  services: [
    {
      id: "desarrollo-web",
      title: "Desarrollo web",
      forWhom:
        "Empresas cuyo sitio actual es lento, no aparece en Google o no representa lo que son. También para quien no tiene sitio y necesita el primero.",
      whatWeBuild:
        "Sitios con Next.js y React. No con plantillas ni constructores visuales: eso es lo que hace que un sitio cargue en seis segundos.",
      tiers: [
        {
          name: "Landing de conversión",
          description: "Una página, construida en código para campañas y lanzamientos. Sin plantilla de por medio: carga en menos de un segundo, que es lo que decide si el visitante que pagaste se queda.",
          priceFrom: "$1.800.000",
          timeline: "10–15 días",
        },
        {
          name: "Sitio corporativo",
          description: "Hasta 8 secciones, con blog y panel de edición. Programado desde cero en Next.js, sin WordPress ni plugins — por eso se puede extender dentro de dos años sin rehacerlo.",
          priceFrom: "$4.500.000",
          timeline: "3–5 semanas",
        },
        {
          name: "Tienda en línea",
          description: "Catálogo, carrito, pasarelas colombianas y panel de edición. Tienda propia, no una plantilla de Shopify o WooCommerce adaptada: las reglas de precio, envío y descuento son las de tu negocio, no las que permite el tema que compraste.",
          priceFrom: "$7.000.000",
          timeline: "5–8 semanas",
        },
      ],
      includedTitle: "Qué incluye en todos los niveles",
      included: [
        "Diseño y desarrollo a medida, adaptado a móvil desde el primer boceto",
        "SEO técnico: estructura, metadatos, sitemap, datos estructurados y velocidad",
        "Formularios conectados a WhatsApp y correo",
        "Analítica configurada para saber de dónde viene cada contacto",
        "Dominio, despliegue y certificado de seguridad",
        "Capacitación para que edites contenido sin depender de nosotros",
        "Dos rondas de ajustes antes de la entrega",
      ],
      excluded: [
        "La redacción de los textos, que puedes sumar como adicional. Te acompañamos y proponemos, pero el conocimiento del negocio es tuyo",
        "Fotografía y vídeo profesional",
        "Gestión de campañas de pauta",
        `Dominio y alojamiento anuales, que van a tu nombre y se pagan aparte (${domainYearlyPrice} el dominio; el alojamiento de un sitio como estos suele quedar en el plan gratuito)`,
      ],
      addOns: {
        title: "Lo que puedes sumar",
        intro:
          "Los precios de arriba son la base. Si tu proyecto necesita algo más, esto es lo que cuesta, sin reunión de por medio.",
        items: [
          {
            name: "Una sección más",
            price: "$300.000",
            description: "Una página más sobre las que incluye tu nivel, con el diseño del sitio, adaptada a móvil y lista para Google. Reutiliza lo que ya está construido: por eso no cuesta lo que costó la primera.",
          },
          {
            name: "Redacción de textos",
            price: "$100.000",
            unit: "por sección",
            description: "Te entrevistamos, escribimos los textos de la sección y los corregimos una vez con tus comentarios. El conocimiento del negocio sigue siendo tuyo; nosotros lo ponemos en palabras.",
          },
          {
            name: "Un artículo de blog",
            price: "$250.000",
            description: "Escrito, revisado contigo y publicado, pensado para responder lo que tus clientes buscan. Ayuda a que te encuentren; ningún artículo garantiza una posición en Google.",
          },
          {
            name: "Migración de tu sitio actual",
            price: "$500.000",
            from: true,
            description: "Pasamos el contenido de tu sitio viejo al nuevo y redirigimos cada dirección antigua a la nueva, para que Google y los enlaces que ya tienes no terminen en una página de error. El precio sube con el número de páginas.",
          },
          {
            name: "Un idioma más",
            price: "$900.000",
            from: true,
            description: "El sitio preparado para dos idiomas: una dirección por idioma y la señal que le dice a Google qué página corresponde a cuál. La traducción no está incluida.",
          },
          {
            name: "Una ronda extra de ajustes",
            price: "$200.000",
            description: "Cada nivel trae dos rondas de ajustes antes de la entrega. Si necesitas una tercera, cuesta esto. Lo que surja después de entregar entra en el soporte, que los primeros 30 días va sin costo.",
          },
        ],
      },
      comparison: {
        title: "Sí, existen sitios por $400.000. Hablemos de eso.",
        intro: [
          "Los has visto en anuncios y son reales. No son una estafa: son ",
          { strong: "otro producto" },
          ". Vale la pena saber cuál de los dos necesitas antes de pagar cualquiera de los dos, y eso depende de tu negocio, no de tu presupuesto.",
        ],
        options: [
          {
            title: "Una plantilla configurada · desde $300.000",
            text: "Compras un diseño ya hecho y alguien le cambia los textos, las fotos y los colores. Es rápido —días— y es lo más barato que hay.",
            forWhom: "necesitas existir en internet, tener dónde mandar a quien te busca, y el sitio no es de donde van a venir tus clientes. Para muchos negocios esto es exactamente lo que hace falta, y decírtelo nos ahorra tiempo a los dos.",
            limitationsLabel: "Dónde se queda corta:",
            limitations: "carga lenta, porque arrastra código de un diseño pensado para mil negocios distintos. Difícil de cambiar sin romper algo. Y cuando el negocio crece, no crece con él: se rehace.",
          },
          {
            title: "Un sitio en WordPress con plugins · desde $2.000.000",
            text: "Un gestor de contenidos con extensiones para cada cosa: formularios, tienda, reservas, SEO. Es el estándar de la industria y funciona.",
            forWhom: "vas a publicar mucho contenido tú mismo, necesitas funciones muy variadas rápido, y te sirve que lo pueda mantener casi cualquier proveedor.",
            limitationsLabel: "Dónde se queda corta:",
            limitations: "cada plugin es código de un tercero que hay que actualizar, que puede chocar con otro y que es la vía de entrada más común cuando un sitio se hackea. La velocidad se pelea plugin por plugin.",
          },
          {
            title: "Desarrollo a medida en código · desde $1.800.000",
            text: "Lo que hacemos. Se programa el sitio desde cero con Next.js y React —las mismas herramientas con las que están construidas las aplicaciones web que usas todos los días—. No hay plantilla ni plugins: solo el código que tu sitio necesita.",
            forWhom: "el sitio tiene que vender, o va a recibir tráfico que pagaste, o tiene que seguir creciendo en dos años, o maneja información y procesos propios.",
            limitationsLabel: "Lo que cuesta:",
            limitations: "más dinero y más tiempo que las otras dos. Si tu caso es el primero de esta lista, no te lo vamos a vender.",
          }
        ],
        close: [
          "Una cosa que conviene saber: ",
          { strong: "a medida no es una categoría de precio, es una categoría de producto." },
          " Un sitio corporativo programado desde cero y uno montado sobre una plantilla pueden tener las mismas ocho secciones y verse parecidos el día de la entrega. Lo que los separa aparece después — en la velocidad, en lo que cuesta cambiarlos y en cuánto aguantan antes de que haya que empezar de nuevo. Por eso publicamos los precios y publicamos esto. ",
          { strong: "La comparación barata es entre números; la que sirve es entre productos." },
        ],
      },
      proof: [
        "Cada página de este sitio puntúa ",
        { strong: "como mínimo 97 en rendimiento y 100 en accesibilidad" },
        " en Lighthouse de Google. Puedes verificarlo tú mismo ahora mismo.",
      ],
      localPage: {
        text: "¿Tu empresa está en Bucaramanga o su área metropolitana? Antes de escribirnos, mira cómo es trabajar con nosotros aquí: reuniones en persona, cómo se paga y qué queda a tu nombre.",
        label: "Desarrollo web en Bucaramanga",
        href: "/desarrollo-web-bucaramanga",
      },
    },
    {
      id: "software-a-medida",
      title: "Software a medida",
      forWhom:
        "Empresas con un proceso propio que ya no cabe en hojas de cálculo, grupos de WhatsApp y la memoria de alguien. Cuando el sistema que necesitas no existe, o existe y cuesta más adaptarte a él que construir el tuyo.",
      whatWeBuild:
        "Plataformas de gestión completas: la información, quién puede verla, qué se hace con ella y qué documentos salen al final.",
      tiers: [
        {
          name: "Sistema interno",
          description: "Un proceso, un equipo, una empresa.",
          priceFrom: "$12.000.000",
          timeline: "6–12 semanas",
        },
        {
          name: "Plataforma multiempresa",
          description: "Varias empresas usando el mismo sistema, tipo SaaS.",
          timeline: "desde 12 semanas",
        },
      ],
      tiersNote: "Por sprints, con entregas parciales que puedes revisar mientras se construye.",
      includedTitle: "Qué incluye",
      included: [
        "Análisis del proceso real, no del que está escrito en un manual",
        "Diseño del modelo de datos y arquitectura",
        "Desarrollo con roles y permisos",
        "Integraciones con las herramientas que ya usas",
        "Infraestructura, respaldos y despliegue",
        "Capacitación al equipo",
      ],
      excluded: [
        "Módulos no contemplados en la fase de descubrimiento",
        "Licencias de software de terceros",
        "Equipos ni hardware",
        "La infraestructura mensual, que va a tu nombre y se paga al proveedor",
      ],
      proof: [
        "FixTrack Pro: plataforma multiempresa en producción desde julio de 2026, con ",
        { strong: "más de 90 órdenes de trabajo reales emitidas" },
        " y 41 cambios de base de datos aplicados sin pérdida de datos.",
      ],
    },
    {
      id: "apps-moviles",
      title: "Apps móviles",
      forWhom:
        "Negocios donde el trabajo ocurre lejos de un escritorio: en campo, en bodega, en ruta, en casa del cliente. Si tu gente necesita registrar algo en el momento en que pasa, necesita el celular.",
      whatWeBuild:
        "Aplicaciones Android que usan de verdad lo que el teléfono tiene: cámara, ubicación, firma en pantalla, lector de QR y funcionamiento sin cobertura.",
      tiers: [
        {
          name: "Frontend sobre tu backend existente",
          description: "Si ya tienes el sistema y le falta la app.",
          priceFrom: "$9.000.000",
          timeline: "4–8 semanas",
        },
        {
          name: "App completa con backend propio",
          priceFrom: "$20.000.000",
          timeline: "8–12 semanas",
        },
      ],
      includedTitle: "Qué incluye",
      included: [
        "App Android instalable, firmada y distribuida",
        "Funcionamiento sin conexión, con sincronización automática al recuperar señal",
        "Uso de cámara, GPS, lector de códigos y captura de firma",
        "Panel web para administrar desde la oficina",
        "Actualizaciones sin que el usuario haga nada",
      ],
      excluded: [
        "Las cuentas de desarrollador de Google Play o App Store, que van a nombre del cliente",
        "Versión iOS, salvo que se acuerde aparte",
      ],
      proof:
        "La app de FixTrack Pro se usa a diario en cuartos de máquinas y sótanos sin cobertura, y nada se pierde ni se duplica al volver la señal.",
    },
    {
      id: "ia-y-automatizacion",
      title: "IA y automatización",
      forWhom:
        "Equipos que repiten todos los días una tarea que consume horas: redactar informes, clasificar solicitudes, responder las mismas preguntas, pasar datos de un sistema a otro.",
      whatWeBuild: [
        "Asistentes que trabajan sobre ",
        { strong: "tu" },
        " información, no sobre internet. Y automatizaciones que eliminan el paso manual, no que lo disimulan.",
      ],
      tiers: [
        {
          name: "Automatización puntual",
          description: "Un flujo, un asistente, una integración.",
          priceFrom: "$3.500.000",
          timeline: "2–3 semanas",
        },
        {
          name: "Agente integrado en tu sistema",
          description: "Con acceso a tus datos y reglas propias.",
          priceFrom: "$9.000.000",
          timeline: "4–6 semanas",
        },
      ],
      includedTitle: "Qué incluye",
      included: [
        "Asistentes que responden sobre tu propia documentación",
        "Redacción asistida con el estilo y el formato de tu empresa",
        "Automatización de procesos entre sistemas",
        ["Reglas y límites definidos contigo ", { strong: "antes" }, " de construir nada"],
      ],
      excluded: [
        "El consumo del modelo, que se paga por uso y se factura aparte. Suele quedar entre unos pocos dólares y decenas al mes, según el volumen",
        "Decisiones automáticas sin revisión humana, cuando hay dinero o responsabilidad legal de por medio",
      ],
      approach: {
        title: "La diferencia está en cómo se hace",
        text: [
          "Una herramienta que completa un informe con un dato plausible que nadie verificó no es un atajo: es un riesgo con apariencia de productividad. En nuestros sistemas el modelo ",
          { strong: "no puede escribir ningún dato que no esté en la información de origen" },
          ". Si falta algo, lo pide; no lo inventa.",
        ],
      },
      proof:
        "El asistente de redacción de FixTrack Pro: el técnico dicta sus apuntes y recibe un borrador con el diagnóstico, las observaciones y las recomendaciones redactadas con el estilo de la empresa. Nada se guarda sin que una persona lo revise.",
    },
  ],

  support: {
    title: "Soporte y evolución",
    scope: "Aplica a cualquiera de los cuatro servicios",
    description:
      "Lo que construimos no se entrega y se abandona. La primera versión nunca es la definitiva, y el valor de estos sistemas aparece en el segundo y el tercer mes de uso real.",
    priceFrom: "$600.000",
    period: "al mes",
    includedTitle: "Qué incluye",
    included: [
      "Correcciones y ajustes sobre lo entregado",
      "Actualizaciones de seguridad y de dependencias",
      "Respaldos verificados",
      "Un informe periódico con los números acordados",
      "Dos horas al mes para mejoras pequeñas, que se acumulan hasta tres meses si no las usas",
    ],
    guarantee: "Los primeros 30 días tras la entrega van sin costo, en garantía.",
    noLockIn: {
      title: "Sin permanencia.",
      text: "Se renueva mes a mes. Si dejamos de aportar valor, lo lógico es que puedas irte — y llevarte todos tus accesos.",
    },
  },

  cta: {
    title: "¿No sabes cuál necesitas?",
    text: "El diagnóstico inicial es gratuito. Revisamos tu operación y te decimos qué conviene atacar primero — aunque la respuesta sea que todavía no necesitas contratarnos.",
    label: "Pide un diagnóstico",
    href: "/contacto",
  },
};
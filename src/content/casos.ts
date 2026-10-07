// Contenido de los casos de éxito. Las páginas /casos y /casos/[slug] solo leen
// de aquí: añadir un caso nuevo es añadir un objeto al arreglo, sin tocar JSX.
//
// ⚠️ Todo el texto sale literal de content/borradores/casos.md. Antes de
// editarlo, relee las restricciones de veracidad de ese archivo: cinco de
// CONTA al principio y cuatro de TAELCO antes de su ficha.

import type { RichText } from "@/content/rich-text";

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// Cada sección del caso es una lista de bloques. El campo `type` le dice a la
// plantilla cómo pintar cada uno, y TypeScript comprueba que cada tipo lleve
// sus propios campos. Así cada caso ordena sus secciones a su manera sin que
// la plantilla sepa nada de él.
export type CaseBlock =
  | { type: "paragraph"; text: RichText }
  | { type: "subheading"; text: string }
  | { type: "list"; items: RichText[] }
  | { type: "features"; items: { title: string; text: string }[] }
  | { type: "definitions"; items: { term: string; description: string }[] }
  | { type: "quote"; text: string }
  | { type: "images"; images: CaseImage[] };

export type CaseSection = {
  // Sirve de id del encabezado, para enlazarlo con aria-labelledby.
  id: string;
  title: string;
  blocks: CaseBlock[];
};

export type CaseStudy = {
  slug: string;
  name: string;
  projectType: string;
  year: number;
  card: { summary: string; image: CaseImage };
  hero: { tag: string; title: string; intro: string; image: CaseImage };
  // Solo los proyectos con sitio público lo tienen: CONTA es una app interna.
  externalLink?: { label: string; href: string };
  sections: CaseSection[];
  cta: { title: string; text: string; label: string; href: string };
};

const contaImages = {
  home: {
    src: "/productos/conta/conta-inicio.jpg",
    width: 1080,
    height: 1920,
    alt: "Celular con la pantalla de inicio de CONTA: 10 créditos por cobrar por 99.000 pesos, pagos recibidos del día y los accesos a listado de créditos, crear cliente, cuadre del recaudador, crear crédito, informe del día y crear abono.",
  },
  credits: {
    src: "/productos/conta/conta-creditos.jpg",
    width: 1080,
    height: 1920,
    alt: "Listado de créditos de la cartera activa con buscador por nombre, filtros de colores por estado y tarjetas de cada cliente con su saldo, valor de la cuota, cuotas pendientes y días de atraso.",
  },
  payment: {
    src: "/productos/conta/conta-cobros.jpg",
    width: 1080,
    height: 1920,
    alt: "Pantalla para registrar un abono: botones para llamar al cliente, ver sus fotos y abrir su ubicación, el saldo total, el valor a recaudar con botones para subirlo o bajarlo y la opción de enviar el recibo al cliente por WhatsApp.",
  },
  clients: {
    src: "/productos/conta/conta-clientes.jpg",
    width: 1080,
    height: 1920,
    alt: "Directorio de clientes con buscador por nombre o alias; cada cliente muestra su dirección, saldo actual y estado de atraso, con botones para llamarlo o escribirle por WhatsApp.",
  },
} satisfies Record<string, CaseImage>;

const taelcoImages = {
  home: {
    src: "/productos/taelco/taelco-inicio.jpg",
    width: 1920,
    height: 1205,
    alt: "Portada de taelcosystems.com: menú con kits, motores, acceso peatonal, control de acceso, tienda y servicios; el titular «Seguridad y Control Absoluto.» sobre una foto de torniquetes y un buscador de equipos.",
  },
  product: {
    src: "/productos/taelco/taelco-producto.jpg",
    width: 1920,
    height: 1205,
    alt: "Ficha de un panel de control de acceso biométrico con su foto, la descripción, un selector entre tres modelos con su precio, el precio del modelo elegido y las unidades en existencia.",
  },
  service: {
    src: "/productos/taelco/taelco-servicio.jpg",
    width: 1920,
    height: 1205,
    alt: "Página del servicio de motobombas y tableros eléctricos con su descripción, botones para pedir mantenimiento o cotizar un tablero y la foto de un equipo de bombeo contra incendio instalado.",
  },
  gallery: {
    src: "/productos/taelco/taelco-galeria.jpg",
    width: 1920,
    height: 1205,
    alt: "Galería de trabajos de un servicio: fotos de motobombas, un estator rebobinado, rodamientos nuevos, contactores y un tablero eléctrico abierto.",
  },
  panelForm: {
    src: "/productos/taelco/taelco-panel-formulario.jpg",
    width: 1920,
    height: 1151,
    alt: "Formulario del panel de administración para publicar un proyecto: casillas para elegir en qué servicios aparece, la marca del equipo y las fotos de portada, del antes y de la galería.",
  },
  panelGallery: {
    src: "/productos/taelco/taelco-panel-galeria.jpg",
    width: 1920,
    height: 1151,
    alt: "Módulo de galería del panel de administración: menú lateral con pedidos, cotizaciones, mensajes, proyectos y productos, un botón para subir fotos y una cuadrícula de fotos de trabajos con su servicio, descripción, municipio y fecha.",
  },
  mobile: {
    src: "/productos/taelco/taelco-movil.jpg",
    width: 720,
    height: 1608,
    alt: "Portada de taelcosystems.com en un celular: el logo con el buscador, el carrito y el menú, el titular «Automatización de Alta Gama.» y un botón para ver kits completos.",
  },
  project: {
    src: "/productos/taelco/taelco-proyecto.jpg",
    width: 1920,
    height: 1205,
    alt: "Proyecto del portafolio contado como caso: el problema y la solución de una motobomba de una red contra incendio, y al lado los detalles, donde el cliente aparece como «Industria en Floridablanca».",
  },
} satisfies Record<string, CaseImage>;

export const caseStudies: CaseStudy[] = [
  {
    slug: "conta",
    name: "CONTA",
    projectType: "App móvil · Android e iOS",
    year: 2026,
    card: {
      summary:
        "La herramienta del cobrador en la calle: cartera del día, registro de abonos con evidencia y cierre de caja, conectada al sistema que la empresa ya tenía",
      image: contaImages.home,
    },
    hero: {
      tag: "App móvil · Android e iOS · 2026",
      title: "La app del cobrador que trabaja en la calle.",
      intro:
        "CONTA es una aplicación de ventas a crédito y recaudo en terreno. La usa el asesor que visita decenas de clientes al día, y quien administra las rutas desde la oficina.",
      image: contaImages.home,
    },
    sections: [
      {
        id: "problema",
        title: "El problema",
        blocks: [
          {
            type: "paragraph",
            text: "La empresa ya tenía lo difícil: un sistema en el servidor y un panel web para administrar. Lo que faltaba era la herramienta de quien está en la calle.",
          },
          {
            type: "paragraph",
            text: "El recaudo en terreno es el flujo de caja de un negocio de ventas a crédito, y ahí es donde todo se vuelve frágil: el abono que se anota mal, el cliente que se crea sin respaldo, el dinero que llega a la oficina sin que nadie pueda reconstruir en qué visita se cobró.",
          },
          {
            type: "paragraph",
            text: [
              "El cobrador necesitaba registrar cada operación ",
              { strong: "en el momento en que ocurre" },
              " y con evidencia, no horas después y de memoria.",
            ],
          },
        ],
      },
      {
        id: "que-construimos",
        title: "Qué construimos",
        blocks: [
          {
            type: "paragraph",
            text: "Una app para Android e iOS desde un solo código, conectada al sistema que la empresa ya tenía funcionando.",
          },
          {
            type: "features",
            items: [
              {
                title: "Su cartera del día",
                text: "El cobrador abre la app y ve cuánto tiene por cobrar, a quién y cuánto lleva recaudado. Con filtros por estado y buscador por nombre.",
              },
              {
                title: "Registrar un cobro sin salir de la pantalla",
                text: "Anota el abono, llama al cliente o abre su dirección en Google Maps, y le envía el recibo por WhatsApp en un toque.",
              },
              {
                title: "Crear clientes y créditos con respaldo",
                text: "Con foto del documento y ubicación del lugar, para que cada operación tenga evidencia de dónde y cuándo se hizo.",
              },
              {
                title: "Cuadre e informe del día",
                text: "El cobrador cierra su caja y ve el resumen de la jornada antes de entregar.",
              },
              {
                title: "Administración de rutas",
                text: "Aprobar créditos, ordenar las visitas, controlar ingresos, gastos y transferencias, y revisar la actividad de cada asesor.",
              },
              {
                title: "Seguridad pensada para la calle",
                text: "Acceso con clave o huella, y protección del contenido cuando la app pasa a segundo plano. El celular del cobrador lleva información financiera de terceros, y eso cambia las reglas.",
              },
            ],
          },
          {
            type: "images",
            images: [contaImages.credits, contaImages.payment, contaImages.clients],
          },
        ],
      },
      {
        id: "decision-dificil",
        title: "La decisión difícil",
        blocks: [
          {
            type: "paragraph",
            text: "Cuando la app salió a pruebas con cobradores reales, empezaron a aparecer errores de «Sin conexión» al crear clientes y créditos desde datos móviles — en celulares que sí tenían señal.",
          },
          {
            type: "paragraph",
            text: [
              "Lo fácil habría sido suponer que era la red del cobrador y pedirle que lo intentara otra vez. ",
              { strong: "Pedimos los registros directamente de los celulares en campo" },
              " y miramos qué estaba pasando de verdad.",
            ],
          },
          { type: "paragraph", text: "Lo que cambiamos:" },
          {
            type: "list",
            items: [
              [
                { strong: "Tiempos de espera más generosos" },
                ", porque una conexión lenta no es una conexión caída",
              ],
              [
                {
                  strong:
                    "Reintento automático ante un corte breve o una falla temporal del servidor",
                },
                " — pero nunca ante un error de datos, donde reintentar solo empeora las cosas",
              ],
              [
                { strong: "Mensajes que dicen qué pasó de verdad" },
                ": sin señal, servidor lento, dato repetido. En vez de un «Sin conexión» genérico que dejaba al cobrador adivinando delante del cliente",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "De paso se aceleró el inicio de sesión, que es lo primero que el cobrador ve cada mañana.",
          },
          {
            type: "quote",
            text: "Una app de recaudo no puede fallar justo cuando el cobrador está frente al cliente. Y cuando falla, lo mínimo es que diga por qué.",
          },
        ],
      },
      {
        id: "como-trabajamos",
        title: "Dos decisiones que explican cómo trabajamos",
        blocks: [
          { type: "subheading", text: "Una incomodidad que dejamos a propósito" },
          {
            type: "paragraph",
            text: "Al volver a la app después de enviar un recibo por WhatsApp, la app vuelve a pedir el PIN. Se podía quitar con un cambio pequeño, y decidimos conservarlo: el celular lleva la cartera de decenas de personas, y la privacidad pesa más que ahorrar un paso.",
          },
          {
            type: "paragraph",
            text: "Lo que sí arreglamos fue el problema real que había detrás — la lista no se actualizaba al volver — sin tocar la protección.",
          },
          { type: "subheading", text: "Letra grande sin romper la pantalla" },
          {
            type: "paragraph",
            text: "Al probar la app con el tamaño de letra del sistema en «extra grande», varias tarjetas se descuadraban y los nombres se encogían hasta volverse ilegibles.",
          },
          {
            type: "paragraph",
            text: "Fijamos un tope de ampliación del 130% y reforzamos las tarjetas afectadas. Así quien necesita letra grande la tiene, sin que la app se deforme. Es un detalle que casi nadie prueba, y que decide si alguien puede usar tu app o no.",
          },
        ],
      },
      {
        id: "tecnologia",
        title: "Tecnología",
        blocks: [
          {
            type: "definitions",
            items: [
              {
                term: "App",
                description:
                  "React Native con Expo, React 19 y TypeScript. Un solo código para Android e iOS",
              },
              { term: "Del teléfono", description: "Cámara, GPS, huella y almacenamiento seguro" },
              {
                term: "Backend",
                description:
                  "API en .NET del propio cliente. Nuestro alcance fue la app y la coordinación del contrato de datos con su equipo",
              },
              {
                term: "Compilación y distribución",
                description: "EAS Build, Google Play y App Store",
              },
              {
                term: "Archivos",
                description: "Firebase Storage para fotos de documentos y soportes",
              },
            ],
          },
        ],
      },
      {
        id: "alcance",
        title: "Nota de alcance",
        blocks: [
          {
            type: "paragraph",
            text: [
              "El proyecto se propuso con cuatro módulos. Se entregó con ",
              { strong: "más de 25 pantallas" },
              ", incluidas las de administración, cuadre del recaudador e informe diario.",
            ],
          },
          {
            type: "quote",
            text: "Esa diferencia enseña algo que aplicamos desde entonces: el alcance se cierra por escrito antes de empezar, y lo que se añade después se cotiza aparte. No por rigidez — porque un alcance que crece sin acuerdo acaba perjudicando a los dos.",
          },
        ],
      },
    ],
    cta: {
      title: "¿Tienes un proceso que ocurre fuera del escritorio?",
      text: "Si tu equipo necesita registrar algo en el momento en que pasa —en campo, en ruta, en casa del cliente— hablemos. El diagnóstico es gratuito.",
      label: "Pide un diagnóstico",
      href: "/contacto",
    },
  },
  {
    slug: "taelco",
    // AGENTS.md: en texto corrido se escribe TAELCO SYSTEMS, en mayúsculas.
    name: "TAELCO SYSTEMS",
    projectType: "Sitio web, tienda en línea y panel de gestión",
    year: 2026,
    card: {
      summary:
        "De no existir en internet a vender equipos, mostrar su trabajo y administrar todo desde su propio sitio, sin depender de nadie",
      image: taelcoImages.home,
    },
    hero: {
      tag: "Sitio web, tienda y panel de gestión · 2026",
      title: "Seis años de trabajo que no se veían en ninguna parte.",
      intro:
        "TAELCO SYSTEMS instala y mantiene portones automáticos, control de acceso y sistemas eléctricos en el área metropolitana de Bucaramanga. Tenía clientes corporativos, dos cuadrillas técnicas y seis años de oficio. En internet, no existía.",
      image: taelcoImages.home,
    },
    externalLink: { label: "Ver el sitio", href: "https://taelcosystems.com" },
    sections: [
      {
        id: "problema",
        title: "El problema",
        blocks: [
          {
            type: "paragraph",
            text: "Sin sitio web, sin dominio, sin correo corporativo. Su presencia digital era una página de Facebook con el nombre de uno solo de sus servicios.",
          },
          { type: "paragraph", text: "Eso costaba en tres frentes:" },
          {
            type: "features",
            items: [
              {
                title: "Las ventas de equipos empezaban de cero cada vez",
                text: "Quien buscaba un motor para portón o un lector biométrico no encontraba catálogo, precios ni fichas técnicas. Cada consulta era una conversación de WhatsApp desde el principio.",
              },
              {
                title: "La credibilidad con empresas",
                text: "Para un cliente corporativo, una empresa sin sitio ni correo propio parece más pequeña de lo que es. El trabajo serio —subestaciones, redes contra incendio, tableros eléctricos— no se veía en ningún sitio.",
              },
              {
                title: "La dependencia",
                text: "Cualquier cambio de contenido iba a depender de un desarrollador.",
              },
            ],
          },
        ],
      },
      {
        id: "que-construimos",
        title: "Qué construimos",
        blocks: [
          {
            type: "paragraph",
            text: [
              "El encargo inicial era una tienda en línea. En el camino quedó claro que el negocio es ",
              { strong: "híbrido" },
              ": la mayor parte de los ingresos viene de servicios técnicos locales, y la mayoría de los clientes no compra en el carrito — escribe por WhatsApp.",
            ],
          },
          {
            type: "paragraph",
            text: "Así que no se construyó una tienda. Se construyeron tres cosas.",
          },
          {
            type: "paragraph",
            text: [
              { strong: "Una tienda" },
              " con catálogo por categorías y marcas, fichas técnicas descargables y selector de modelo con precio y existencias por variante. Los equipos industriales van «bajo cotización», sin precio público y con solicitud directa. Se puede pedir sin crear cuenta.",
            ],
          },
          {
            type: "paragraph",
            text: [
              { strong: "Una vitrina de servicios" },
              ": seis páginas, cada una con su galería de trabajos reales y los proyectos relacionados. Y un portafolio donde cada proyecto se cuenta como caso — el problema, la solución y las fotos del antes y el después.",
            ],
          },
          {
            type: "paragraph",
            text: [
              { strong: "Un panel para que TAELCO se maneje solo." },
              " Cargan y editan productos con sus fotos, modelos y fichas en PDF. Publican proyectos y fotos de trabajo en la página del servicio que corresponde, el mismo día que terminan. Gestionan pedidos, cotizaciones y mensajes, y contactan al cliente por WhatsApp o correo con un clic.",
            ],
          },
          {
            type: "paragraph",
            text: "Además: dominio y correos corporativos, avisos por correo de cada pedido, ficha de Google Business corregida y el sitio verificado en Search Console.",
          },
          {
            type: "images",
            images: [
              taelcoImages.product,
              taelcoImages.service,
              taelcoImages.gallery,
              taelcoImages.panelForm,
              taelcoImages.panelGallery,
              taelcoImages.mobile,
            ],
          },
        ],
      },
      {
        id: "decision-dificil",
        title: "La decisión difícil",
        blocks: [
          { type: "subheading", text: "Medir WhatsApp, no solo el carrito" },
          {
            type: "paragraph",
            text: "Una tienda se mide por ventas en línea. Pero en TAELCO la mayoría de los clientes escribe por WhatsApp, y si solo medíamos el carrito, la analítica iba a decir que el sitio no generaba clientes — y eso habría sido falso.",
          },
          {
            type: "paragraph",
            text: [
              "Cada botón de WhatsApp y de llamada registra ",
              { strong: "desde qué página" },
              " se pulsó. Y los mensajes que llegan desde un anuncio se marcan con una referencia, para que TAELCO pueda saber, en su propio WhatsApp, qué conversaciones vinieron de la publicidad.",
            ],
          },
          {
            type: "quote",
            text: "Medir lo que de verdad pasa es más difícil que medir lo que el sistema trae de fábrica. Y es la diferencia entre saber si la inversión funciona o no.",
          },
        ],
      },
      {
        id: "como-trabajamos",
        title: "Dos decisiones que explican cómo trabajamos",
        blocks: [
          { type: "subheading", text: "Independencia antes que velocidad" },
          {
            type: "paragraph",
            text: "Cargar los primeros productos directamente en la base de datos era más rápido, y así se hizo al principio. Pero dejaba a TAELCO dependiendo de nosotros para cambiar un precio.",
          },
          {
            type: "paragraph",
            text: "Se decidió construir el panel completo —productos, proyectos y galería— aunque eso retrasara otras partes del proyecto. Un sitio que el cliente no puede actualizar envejece en semanas.",
          },
          { type: "subheading", text: "Lo que no se publica" },
          {
            type: "paragraph",
            text: [
              "Varios de los trabajos más fuertes de TAELCO son para contratistas de grandes empresas. Establecimos como regla que ",
              { strong: "ningún cliente se nombra sin autorización escrita" },
              ", y que las fotos se recortan para no mostrar placas, caras ni logotipos.",
            ],
          },
          {
            type: "paragraph",
            text: "El portafolio cuenta el trabajo —«una subestación eléctrica en Floridablanca»— sin exponer a nadie. Es la misma regla que aplicamos con nuestros propios clientes.",
          },
          { type: "images", images: [taelcoImages.project] },
        ],
      },
      {
        id: "tecnologia",
        title: "Tecnología",
        blocks: [
          {
            type: "definitions",
            items: [
              {
                term: "Frontend",
                description: "Next.js 16 con App Router, React 19, TypeScript, Tailwind CSS 4",
              },
              {
                term: "Backend",
                description:
                  "Server Actions, con validación de precios y existencias en el servidor",
              },
              {
                term: "Base de datos",
                description:
                  "Supabase — PostgreSQL con seguridad a nivel de fila, almacenamiento de imágenes y documentos, y acceso al panel por enlace mágico",
              },
              {
                term: "Infraestructura",
                description: "Vercel con despliegue continuo desde GitHub",
              },
              {
                term: "Otros",
                description:
                  "Resend para los correos, Google Analytics 4 con Consent Mode, Search Console y Google Business Profile",
              },
            ],
          },
          {
            type: "quote",
            text: "Es el mismo stack con el que está construido este sitio. No vendemos una cosa y usamos otra.",
          },
        ],
      },
    ],
    cta: {
      title: "¿Tu empresa no se ve en internet como es?",
      text: "Si llevas años haciendo buen trabajo y no se nota en ninguna parte, el diagnóstico es gratuito. Revisamos qué tienes y te decimos por dónde empezar.",
      label: "Pide un diagnóstico",
      href: "/contacto",
    },
  },
];

// Textos de la página de listado, que no pertenecen a ningún caso.
export const casesIndex = {
  title: "Pocos casos, contados completos.",
  intro:
    "Preferimos mostrar un proyecto con sus decisiones difíciles que una galería de logos sin contexto. Esto es lo que hemos construido y lo que aprendimos haciéndolo.",
  // FixTrack Pro no es un caso: es producto propio. Por eso no va en el arreglo
  // de casos y la página lo pinta aparte, con otro diseño.
  ownProduct: {
    tag: "Producto propio",
    title: "¿Buscas nuestro producto propio?",
    text: "FixTrack Pro no fue un encargo. Lo construimos, lo mantenemos y hay una empresa operando con él todos los días.",
    label: "Conoce FixTrack Pro",
    href: "/productos/fixtrack-pro",
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

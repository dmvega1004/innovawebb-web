// Contenido de la página /contacto y de los dos correos que salen del
// formulario, separado de la presentación y de la lógica de envío.
// Fuente: content/borradores/contacto.md.

import { legalName } from "@/content/legal";
import { whatsappMessages } from "@/content/whatsapp";

export type ContactLink = { label: string; href: string };

// Fuente única del correo, el teléfono y la ciudad: /nosotros, /privacidad,
// la portada y el pie los leen de aquí. Si cambian, se cambian solo en este
// archivo.
export const contactEmail = "innovawebb.info@gmail.com";
export const contactPhone = "+57 300 759 4787";
// Ciudad y departamento por separado porque los datos estructurados los
// declaran en campos distintos; el texto visible los une.
export const contactLocality = "Bucaramanga";
export const contactRegion = "Santander";
export const contactCity = `${contactLocality}, ${contactRegion}`;
// La ciudad como la piden los textos legales, con el país.
export const legalCity = `${contactCity}, Colombia`;

// Copia exacta del perfil de Google Business. Los datos estructurados los
// declaran, y si el sitio y el perfil se contradicen, Google desconfía de los
// dos: si cambia uno, se cambia el otro el mismo día.
export const serviceAreas = ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta"];

// Días en inglés porque así los nombra schema.org. El domingo no aparece: un
// día que no figura es un día cerrado.
export const openingHours = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  { days: ["Saturday"], opens: "08:00", closes: "13:00" },
];

// wa.me exige el número solo con dígitos: sin «+», sin espacios. Se calcula
// del visible para que el enlace no pueda quedarse con un número viejo.
export const whatsappUrl = `https://wa.me/${contactPhone.replace(/\D/g, "")}`;

// El mismo enlace con el mensaje ya escrito. encodeURIComponent convierte los
// espacios, tildes y comas en algo que una URL puede llevar.
export function whatsappUrlWithText(text: string): string {
  return `${whatsappUrl}?text=${encodeURIComponent(text)}`;
}

// En /contacto no hay botón flotante: los enlaces de WhatsApp de la página
// llevan su propio mensaje para que la medición siga completa.
const contactWhatsappUrl = whatsappUrlWithText(whatsappMessages.contact);

// Valores del selector «¿Qué necesitas?». El value viaja en el formulario y lo
// valida el esquema; el label es lo que ve el visitante y lo que llega en el aviso.
export const serviceOptions = [
  { value: "desarrollo-web", label: "Desarrollo web" },
  { value: "software-a-medida", label: "Software a medida" },
  { value: "app-movil", label: "App móvil" },
  { value: "ia-y-automatizacion", label: "IA y automatización" },
  { value: "todavia-no-lo-se", label: "Todavía no lo sé" },
] as const;

export type ServiceOptionValue = (typeof serviceOptions)[number]["value"];

export const contactPage = {
  metadata: {
    title: "Contacto: pide un diagnóstico gratuito | InnovaWebb",
    description:
      `Cuéntanos qué necesitas y te respondemos en menos de 24 horas hábiles. Diagnóstico gratuito y sin compromiso. También por WhatsApp: ${contactPhone}.`,
  },

  hero: {
    title: "Empecemos por el diagnóstico.",
    intro:
      "Cuéntanos qué necesitas y en pocos días tendrás un informe con el estado real de tu operación y una recomendación concreta de por dónde empezar. Sin compromiso y sin discurso de venta.",
  },

  form: {
    optionalLabel: "opcional",
    fields: {
      name: { label: "Nombre" },
      email: { label: "Correo", hint: "Aquí te respondemos." },
      phone: { label: "Teléfono / WhatsApp", hint: "Por si prefieres que te llamemos." },
      company: { label: "Empresa" },
      service: { label: "¿Qué necesitas?", emptyOption: "Elige una opción" },
      message: {
        label: "Mensaje",
        placeholder:
          "Cuéntanos qué estás intentando resolver. No hace falta que sepas la solución — para eso está el diagnóstico.",
      },
    },
    consent: {
      // Aviso de privacidad del artículo 2.2.2.25.3.3 del Decreto 1074 de 2015:
      // responsable, finalidad, derechos y cómo ejercerlos. La versión anterior
      // queda en el historial de Git, que es como se conserva el modelo.
      before: `Autorizo a ${legalName} (InnovaWebb) a tratar mis datos para responder esta solicitud, según la `,
      link: { label: "política de privacidad", href: "/privacidad" },
      after: `. Puedo conocer, corregir o pedir que se borren mis datos, y revocar esta autorización, escribiendo a ${contactEmail}.`,
      // Solo para lectores de pantalla: el enlace abre otra pestaña para no
      // perder lo que ya se escribió en el formulario.
      newTabNotice: " (se abre en una pestaña nueva)",
    },
    submitLabel: "Enviar mensaje",
    pendingLabel: "Enviando…",
  },

  errors: {
    name: "Dinos cómo te llamas",
    emailEmpty: "Necesitamos un correo para responderte",
    emailInvalid: "Ese correo no parece válido. Revísalo",
    messageShort: "Cuéntanos un poco más — con dos líneas nos hacemos una idea",
    consent: "Necesitamos tu autorización para poder responderte",
    tooLong: "Es demasiado largo. Resúmelo un poco",
    invalidOption: "Elige una de las opciones de la lista",
    server:
      `No pudimos enviar tu mensaje. Escríbenos por WhatsApp al ${contactPhone} y lo resolvemos`,
  },

  success: {
    title: "Mensaje recibido.",
    text: "Te respondemos en menos de 24 horas hábiles al correo que nos dejaste. Si es urgente, escríbenos por WhatsApp y lo vemos de una vez.",
  },

  whatsapp: { label: "Escribir por WhatsApp", href: contactWhatsappUrl },

  channels: {
    title: "O escríbenos directo",
    items: [
      { label: "WhatsApp", value: contactPhone, href: contactWhatsappUrl },
      {
        label: "Correo",
        value: contactEmail,
        href: `mailto:${contactEmail}`,
      },
      {
        label: "Dónde estamos",
        value: `${contactCity}. Trabajamos en remoto para toda Colombia`,
      },
    ],
  },

  nextSteps: {
    title: "Qué pasa después de que escribas",
    steps: [
      {
        title: "Te respondemos en menos de 24 horas hábiles.",
        text: "No es un formulario que cae en un buzón que nadie lee.",
      },
      {
        title: "Hablamos 30 minutos,",
        text: "por llamada o WhatsApp, para entender qué necesitas.",
      },
      {
        title: "Te mandamos el diagnóstico por escrito,",
        text: "con hallazgos y una recomendación.",
      },
    ],
    closing:
      "El diagnóstico es gratuito y sin compromiso. Si la conclusión es que todavía no necesitas contratarnos, te lo decimos.",
  },

  emails: {
    senderName: "InnovaWebb · Formulario web",
    // Contenido fijo a propósito: nunca repite nada de lo que escribió el
    // visitante. Si lo hiciera, cualquiera podría usar el formulario para
    // mandarle su propio texto a un tercero desde innovawebb.com.
    confirmation: {
      subject: "Recibimos tu mensaje — InnovaWebb",
      text: [
        "Hola:",
        "",
        "Recibimos tu mensaje. Te respondemos en menos de 24 horas hábiles al correo desde el que nos escribiste.",
        "",
        `Si necesitas algo antes, escríbenos por WhatsApp al ${contactPhone}.`,
        "",
        "— InnovaWebb",
        "innovawebb.com",
      ].join("\n"),
    },
    internal: {
      subjectPrefix: "[Web] Nuevo contacto — ",
      dateLabel: "Fecha",
      pageLabel: "Página",
      emptyValue: "—",
    },
  },
};

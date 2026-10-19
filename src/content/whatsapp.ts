// Mensajes precargados de WhatsApp, uno por página. Son la medición del sitio
// mientras no haya analítica: el primer mensaje de cada conversación dice desde
// qué página escribió la persona. Por eso cada uno empieza distinto.
//
// Es la voz del visitante hablándole al negocio, así que no tutea ni ustedea:
// «en la web de InnovaWebb» evita elegir, y además nombra el sitio en la bandeja.
//
// El enlace del pie no lleva mensaje: si llega uno vacío, vino del pie.

export const whatsappMessages = {
  home: "Hola, vi la web de InnovaWebb y quería consultar.",
  services: "Hola, vi los servicios en la web de InnovaWebb y quería consultar.",
  webBucaramanga:
    "Hola, vi la página de desarrollo web en Bucaramanga en la web de InnovaWebb y quería consultar.",
  cases: "Hola, vi los casos en la web de InnovaWebb y quería consultar.",
  process: "Hola, vi cómo es el proceso de trabajo en la web de InnovaWebb y quería consultar.",
  blog: "Hola, vi el blog en la web de InnovaWebb y quería consultar.",
  about: "Hola, vi la página Nosotros en la web de InnovaWebb y quería consultar.",
  contact: "Hola, escribo desde la página de contacto de la web de InnovaWebb.",
  privacy: "Hola, leí la política de privacidad en la web de InnovaWebb y tengo una pregunta.",
  fixtrack: "Hola, vi FixTrack Pro en la web de InnovaWebb y quería saber más.",
};

// Un caso nuevo tiene mensaje propio sin tocar este archivo.
export function caseMessage(caseName: string): string {
  return `Hola, vi el caso de ${caseName} en la web de InnovaWebb y quería consultar.`;
}

// Lo mismo para los artículos: el título dice cuál leyó.
export function blogPostMessage(postTitle: string): string {
  return `Hola, leí «${postTitle}» en el blog de InnovaWebb y quería consultar.`;
}

// aria-label del botón flotante. Reemplaza al contenido del enlace para el
// lector de pantalla, así que el aviso de pestaña nueva tiene que ir aquí.
export const whatsappButtonLabel =
  "Escribir a InnovaWebb por WhatsApp (se abre en una pestaña nueva)";

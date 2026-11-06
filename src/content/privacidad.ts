// Contenido de la página /privacidad, separado de la presentación.
// Fuente: content/borradores/privacidad.md, redactado según la Ley 1581 de
// 2012 y el Decreto 1377 de 2013. Pendiente de revisión por un abogado.

import { contactEmail, contactPhone } from "@/content/contacto";
import { legalCity, legalName, taxId } from "@/content/legal";
import type { RichText } from "@/content/rich-text";

// Un texto legal mezcla párrafos, listas y subtítulos sin un orden fijo.
// Cada bloque dice qué es con «type», y la página dibuja cada tipo a su manera.
export type LegalBlock =
  | { type: "paragraph"; text: RichText }
  | { type: "list"; items: RichText[] }
  | { type: "subheading"; text: string };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type PrivacyPage = {
  metadata: { title: string; description: string };
  title: string;
  lastUpdated: { label: string; value: string };
  sections: LegalSection[];
};

export const privacyPage: PrivacyPage = {
  metadata: {
    title: "Política de tratamiento de datos personales | InnovaWebb",
    description:
      "Qué datos recoge InnovaWebb en su formulario de contacto, para qué los usa, a dónde viajan y cómo ejercer tus derechos según la Ley 1581 de 2012.",
  },

  // En minúsculas, no «Política de Tratamiento de Datos Personales»: las
  // mayúsculas en cada palabra son una convención del inglés.
  title: "Política de tratamiento de datos personales",
  lastUpdated: {
    label: "Última actualización:",
    // La del último cambio del texto. Cambia cuando cambia la política, no con
    // cada despliegue: una fecha que se mueve sola deja de informar.
    value: "15 de octubre de 2026",
  },

  sections: [
    {
      id: "responsable",
      title: "Quién es responsable de tus datos",
      blocks: [
        {
          type: "paragraph",
          text: [
            { strong: legalName },
            ", persona natural que opera bajo el nombre comercial ",
            { strong: "InnovaWebb" },
            ".",
          ],
        },
        {
          type: "list",
          items: [
            `NIT: ${taxId}`,
            `Ciudad: ${legalCity}`,
            ["Correo de contacto: ", { strong: contactEmail }],
            `WhatsApp: ${contactPhone}`,
          ],
        },
        {
          type: "paragraph",
          text: "Esta política aplica a los datos personales que recogemos a través de innovawebb.com.",
        },
      ],
    },
    {
      id: "datos",
      title: "Qué datos recogemos",
      blocks: [
        {
          type: "paragraph",
          text: "Únicamente los que escribes voluntariamente en el formulario de contacto:",
        },
        {
          type: "list",
          items: [
            "Nombre",
            "Correo electrónico",
            "Teléfono, si decides dejarlo",
            "Nombre de tu empresa, si decides dejarlo",
            "El mensaje que nos escribes",
          ],
        },
        {
          type: "paragraph",
          text: [
            "Además, por razones técnicas de seguridad, el sitio registra tu ",
            { strong: "dirección IP de forma cifrada" },
            " durante un máximo de 24 horas. Sirve únicamente para evitar que robots usen el formulario para enviar correo masivo. No se guarda en claro y no permite identificarte.",
          ],
        },
        {
          type: "paragraph",
          text: "Nuestro proveedor de alojamiento también registra direcciones IP en sus historiales técnicos, como hace cualquier servidor web.",
        },
        {
          type: "paragraph",
          text: [
            { strong: "No usamos cookies de seguimiento publicitario." },
            " No recogemos datos sensibles —salud, origen étnico, orientación política o sexual, datos biométricos— ni datos de menores de edad.",
          ],
        },
      ],
    },
    {
      id: "finalidad",
      title: "Para qué los usamos",
      blocks: [
        {
          type: "paragraph",
          text: ["Para una sola cosa: ", { strong: "responder a tu solicitud" }, "."],
        },
        { type: "paragraph", text: "En concreto:" },
        {
          type: "list",
          items: [
            "Contactarte para atender lo que nos preguntaste",
            "Prepararte un diagnóstico o una propuesta, si eso fue lo que pediste",
            "Mantener la conversación comercial mientras siga activa",
          ],
        },
        {
          type: "paragraph",
          text: [
            { strong: "No vendemos ni compartimos tus datos con terceros con fines comerciales." },
            " No te vamos a inscribir en ninguna lista de correos sin que lo autorices por separado y de forma expresa.",
          ],
        },
      ],
    },
    {
      id: "conservacion",
      title: "Cuánto tiempo los conservamos",
      blocks: [
        {
          type: "list",
          items: [
            [
              "Si la conversación no prospera: ",
              { strong: "hasta 12 meses" },
              " desde el último contacto",
            ],
            "Si llegamos a trabajar juntos: mientras dure la relación comercial y el tiempo que exija la ley para efectos contables y tributarios",
          ],
        },
        {
          type: "paragraph",
          text: "Puedes pedir que los borremos antes en cualquier momento.",
        },
      ],
    },
    {
      id: "transferencia",
      title: "A dónde viajan tus datos",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Para enviarte y recibir correos usamos ",
            { strong: "Resend" },
            ", un servicio de correo transaccional con servidores en ",
            { strong: "Estados Unidos" },
            ". Esto significa que tus datos de contacto salen de Colombia.",
          ],
        },
        {
          type: "paragraph",
          text: "Te lo decimos porque la ley nos obliga y porque nos parece correcto que lo sepas. Al enviar el formulario autorizas esa transferencia internacional.",
        },
        {
          type: "paragraph",
          text: [
            "El sitio está alojado en ",
            { strong: "Vercel" },
            ", también con infraestructura fuera de Colombia.",
          ],
        },
        {
          type: "paragraph",
          text: [
            "Y los avisos del formulario llegan a un buzón de ",
            { strong: "Gmail" },
            ", de Google, con servidores igualmente fuera del país. Eso significa que Google procesa el contenido de tu mensaje como proveedor de correo.",
          ],
        },
        {
          type: "paragraph",
          text: "Ninguno de los tres usa tus datos para fines comerciales propios: solo procesan lo necesario para que el servicio funcione.",
        },
      ],
    },
    {
      id: "derechos",
      title: "Tus derechos",
      blocks: [
        { type: "paragraph", text: "La Ley 1581 de 2012 te da derecho a:" },
        {
          type: "list",
          items: [
            [{ strong: "Conocer" }, " qué datos tuyos tenemos"],
            [
              { strong: "Actualizarlos" },
              " o ",
              { strong: "rectificarlos" },
              " si están mal o incompletos",
            ],
            [{ strong: "Solicitar prueba" }, " de la autorización que nos diste"],
            [
              { strong: "Revocar" },
              " la autorización y pedir que los ",
              { strong: "suprimamos" },
            ],
            [{ strong: "Presentar quejas" }, " ante la Superintendencia de Industria y Comercio"],
          ],
        },
        { type: "subheading", text: "Cómo ejercerlos" },
        {
          type: "paragraph",
          text: [
            "Escríbenos a ",
            { strong: contactEmail },
            " con el asunto «Datos personales», indicando tu nombre y qué necesitas.",
          ],
        },
        {
          type: "paragraph",
          text: [
            "Respondemos en un máximo de ",
            { strong: "10 días hábiles" },
            " para consultas y ",
            { strong: "15 días hábiles" },
            " para reclamos, como exige la ley. Si necesitamos más tiempo, te lo decimos antes de que se cumpla el plazo, explicando por qué.",
          ],
        },
        { type: "paragraph", text: "No cobramos nada por esto." },
      ],
    },
    {
      id: "autorizacion",
      title: "Tu autorización",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Al marcar la casilla del formulario y enviarlo, autorizas de forma ",
            { strong: "libre, previa, expresa e informada" },
            " que tratemos tus datos según esta política.",
          ],
        },
        {
          type: "paragraph",
          text: "La casilla nunca viene marcada por defecto: marcarla es una decisión tuya.",
        },
        {
          type: "paragraph",
          text: "Puedes revocar esa autorización cuando quieras, por el mismo canal del punto anterior.",
        },
      ],
    },
    {
      id: "seguridad",
      title: "Seguridad",
      blocks: [
        {
          type: "paragraph",
          text: "Aplicamos medidas razonables para proteger tus datos: conexión cifrada (HTTPS) en todo el sitio, acceso restringido a la información y proveedores que cumplen estándares internacionales de seguridad.",
        },
        {
          type: "paragraph",
          text: "Ningún sistema es infalible. Si llegara a ocurrir un incidente que afecte tus datos, te lo informaríamos y lo reportaríamos a la autoridad, como exige la norma.",
        },
      ],
    },
    {
      id: "cambios",
      title: "Cambios en esta política",
      blocks: [
        {
          type: "paragraph",
          text: "Si la modificamos, publicaremos la nueva versión aquí con su fecha. Si el cambio afecta de forma sustancial el uso de tus datos, te lo comunicaremos por el correo que nos dejaste.",
        },
      ],
    },
  ],
};

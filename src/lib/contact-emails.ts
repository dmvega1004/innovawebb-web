import "server-only";
import { contactPage, serviceOptions } from "@/content/contacto";
import type { ContactInput } from "@/lib/contact-schema";
import type { EmailMessage } from "@/lib/resend";

// Los dos correos van en texto plano, sin HTML. Así lo que escribió el
// visitante no puede inyectar marcado en el aviso que llega a Gmail, y no hay
// nada que escapar.

const { form, emails } = contactPage;

function senderAddress(): string {
  const address = process.env.CONTACTO_EMAIL_REMITENTE;
  if (!address) {
    throw new Error("Falta CONTACTO_EMAIL_REMITENTE en las variables de entorno");
  }
  // Entre comillas porque el nombre lleva «·», que fuera de comillas no es
  // válido en una cabecera de correo.
  return `"${emails.senderName}" <${address}>`;
}

// Sin saltos de línea ni espacios repetidos: el nombre va en el asunto.
function singleLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/Bogota",
  }).format(date);
}

export function buildInternalEmail(
  input: ContactInput,
  meta: { sentAt: Date; page: string },
): EmailMessage {
  const destination = process.env.CONTACTO_EMAIL_DESTINO;
  if (!destination) {
    throw new Error("Falta CONTACTO_EMAIL_DESTINO en las variables de entorno");
  }

  const empty = emails.internal.emptyValue;
  const serviceLabel =
    serviceOptions.find((option) => option.value === input.service)?.label ?? empty;

  const lines = [
    `${form.fields.name.label}: ${singleLine(input.name)}`,
    `${form.fields.email.label}: ${input.email}`,
    `${form.fields.phone.label}: ${input.phone || empty}`,
    `${form.fields.company.label}: ${input.company || empty}`,
    `${form.fields.service.label} ${serviceLabel}`,
    `${emails.internal.dateLabel}: ${formatDate(meta.sentAt)} (hora de Colombia)`,
    `${emails.internal.pageLabel}: ${meta.page}`,
    "",
    `${form.fields.message.label}:`,
    input.message,
  ];

  return {
    from: senderAddress(),
    to: destination,
    subject: `${emails.internal.subjectPrefix}${singleLine(input.name)}`,
    text: lines.join("\n"),
    // Con esto, «Responder» en Gmail le escribe directamente a quien llenó el
    // formulario, no al remitente del sitio.
    replyTo: input.email,
  };
}

// Contenido fijo: recibe solo la dirección de destino, nunca el mensaje.
export function buildConfirmationEmail(to: string): EmailMessage {
  return {
    from: senderAddress(),
    to,
    subject: emails.confirmation.subject,
    text: emails.confirmation.text,
  };
}

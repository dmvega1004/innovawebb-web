"use server";

import { headers } from "next/headers";
import { buildConfirmationEmail, buildInternalEmail } from "@/lib/contact-emails";
import {
  HONEYPOT_FIELD,
  getFieldErrors,
  readContactForm,
  validateContact,
  type ContactFormState,
} from "@/lib/contact-schema";
import { checkAndRecord, hashKey } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/resend";

const ONE_HOUR_MS = 60 * 60 * 1000;
const ONE_DAY_MS = 24 * ONE_HOUR_MS;

// Límites. Cada contacto legítimo gasta 2 correos (aviso + confirmación).
// Envíos válidos por IP y hora: de sobra para una persona, poco para un bot.
const MAX_SUBMISSIONS_PER_IP_PER_HOUR = 5;
// Confirmaciones por dirección y hora: evita bombardear a un tercero con avisos.
const MAX_CONFIRMATIONS_PER_ADDRESS_PER_HOUR = 1;
// Correos al día desde este formulario. La cuenta de Resend la comparte
// FixTrack Pro y el plan gratuito permite 100 al día en total: este tope
// reserva el resto para el producto. Es por instancia (ver rate-limit.ts), así
// que reduce el riesgo, pero no lo elimina.
const MAX_FORM_EMAILS_PER_DAY = 40;

async function getRequestContext() {
  const requestHeaders = await headers();
  // TEMPORAL, mientras el sitio esté en Netlify: la plataforma escribe la IP real
  // del visitante en x-nf-client-connection-ip. Esa cabecera solo es fiable ahí.
  // En Vercel nadie la pone ni la limpia, así que un visitante podría falsificarla
  // y saltarse el límite por IP: al volver a Vercel hay que quitarla.
  const netlifyIp = requestHeaders.get("x-nf-client-connection-ip")?.trim();
  // Respaldo. En Vercel, x-forwarded-for lo pone la plataforma y su primer valor
  // es la IP real del visitante. Fuera de Vercel podría venir falsificado.
  const forwardedFor = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = netlifyIp || forwardedFor || requestHeaders.get("x-real-ip") || "desconocida";
  const page = requestHeaders.get("referer") ?? "/contacto";
  return { ip, page };
}

export async function submitContact(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Si el campo trampa trae algo, se responde «éxito» sin enviar nada: un bot
  // que recibe un error aprende a evitarlo; uno que cree que funcionó, no.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot !== "") {
    return { status: "success" };
  }

  const values = readContactForm(formData);
  const result = validateContact(values);
  if (!result.success) {
    return { status: "invalid", fieldErrors: getFieldErrors(result.error), values };
  }
  const input = result.data;

  const { ip, page } = await getRequestContext();

  // El límite por IP se cuenta después de validar: un error de tecleo no gasta
  // intentos, y los envíos inválidos no cuestan nada porque no mandan correo.
  if (!checkAndRecord(`ip:${hashKey(ip)}`, MAX_SUBMISSIONS_PER_IP_PER_HOUR, ONE_HOUR_MS)) {
    console.warn("[contacto] Límite por IP alcanzado");
    return { status: "error", values };
  }

  if (!checkAndRecord("global:form-emails", MAX_FORM_EMAILS_PER_DAY, ONE_DAY_MS)) {
    console.error("[contacto] Tope diario de correos del formulario alcanzado");
    return { status: "error", values };
  }

  // 1. El aviso interno es lo que importa: si falla, el visitante tiene que
  //    saberlo para escribir por otro canal.
  const notice = await sendEmail(buildInternalEmail(input, { sentAt: new Date(), page }));
  if (!notice.ok) {
    return { status: "error", values };
  }

  // 2. La confirmación es una cortesía. Si se omite por el límite o falla, el
  //    mensaje ya nos llegó, así que el visitante ve el éxito igualmente.
  const address = input.email.toLowerCase();
  const canConfirm =
    checkAndRecord(
      `confirmation:${hashKey(address)}`,
      MAX_CONFIRMATIONS_PER_ADDRESS_PER_HOUR,
      ONE_HOUR_MS,
    ) && checkAndRecord("global:form-emails", MAX_FORM_EMAILS_PER_DAY, ONE_DAY_MS);

  if (canConfirm) {
    const confirmation = await sendEmail(buildConfirmationEmail(input.email));
    if (!confirmation.ok) {
      console.error(`[contacto] Aviso enviado, pero falló la confirmación (${confirmation.reason})`);
    }
  } else {
    console.warn("[contacto] Confirmación omitida por límite de destino o tope diario");
  }

  return { status: "success" };
}

import "server-only";
import * as z from "zod";

// Envío de correos con la API REST de Resend, sin su SDK: una petición POST
// con la clave en la cabecera y el correo en JSON. Lo que el SDK haría por
// nosotros —interpretar la respuesta y convertir los fallos en errores con
// tipo— está escrito a mano abajo.
//
// «server-only» rompe el build si este archivo llega a importarse desde un
// componente de cliente: la clave de la API nunca debe viajar al navegador.

const RESEND_ENDPOINT = "https://api.resend.com/emails";
// Si Resend no contesta en 10 s, se corta: el visitante está esperando.
const REQUEST_TIMEOUT_MS = 10_000;

export type EmailMessage = {
  from: string;
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
};

// Cada motivo de fallo pide una reacción distinta, por eso se distinguen:
// «auth» y «rejected» son errores nuestros de configuración o de código;
// «rate-limited» y «server» son de Resend y suelen pasar solos.
export type EmailFailureReason =
  | "config"
  | "network"
  | "timeout"
  | "rejected"
  | "auth"
  | "rate-limited"
  | "server"
  | "unexpected";

export type SendEmailResult =
  | { ok: true; id: string }
  | { ok: false; reason: EmailFailureReason; status?: number };

// Forma de las respuestas de Resend. Se validan en vez de confiar en ellas:
// lo que llega por la red es «unknown» hasta que se demuestre lo contrario.
const successBody = z.object({ id: z.string() });
const errorBody = z.object({ name: z.string().optional(), message: z.string().optional() });

function reasonForStatus(status: number): EmailFailureReason {
  // 400 y 422: la petición está mal formada (un «from» inválido, un campo
  // que falta). Es un error de código, no se arregla reintentando.
  if (status === 400 || status === 422) return "rejected";
  // 401 y 403: clave inválida, revocada, sin permisos, o dominio sin verificar.
  if (status === 401 || status === 403) return "auth";
  // 429: demasiadas peticiones por segundo, o se agotó la cuota diaria de la
  // cuenta. Esta cuenta la comparte FixTrack Pro: si aparece, hay que mirarlo.
  if (status === 429) return "rate-limited";
  if (status >= 500) return "server";
  return "unexpected";
}

// Lee el cuerpo de error sin fallar: puede no ser JSON (un proxy, una página
// de error HTML), y en ese caso basta con el código de estado.
async function readErrorDetail(response: Response): Promise<string> {
  try {
    const parsed = errorBody.safeParse(await response.json());
    if (parsed.success) {
      return [parsed.data.name, parsed.data.message].filter(Boolean).join(": ");
    }
  } catch {
    // El cuerpo no era JSON.
  }
  return "sin detalle";
}

export async function sendEmail(message: EmailMessage): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[resend] Falta RESEND_API_KEY en las variables de entorno");
    return { ok: false, reason: "config" };
  }

  let response: Response;
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      // La API REST usa reply_to; replyTo es el nombre que le da el SDK.
      body: JSON.stringify({
        from: message.from,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        reply_to: message.replyTo,
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    // fetch solo lanza si no hubo respuesta: sin red, DNS caído o tiempo agotado.
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.error(`[resend] Sin respuesta: ${timedOut ? "tiempo agotado" : "error de red"}`);
    return { ok: false, reason: timedOut ? "timeout" : "network" };
  }

  // Resend responde 200 con { id } cuando acepta el correo. Cualquier otra
  // cosa, incluido otro 2xx inesperado, se trata como fallo.
  if (response.status === 200) {
    const parsed = successBody.safeParse(await response.json().catch(() => null));
    if (parsed.success) {
      return { ok: true, id: parsed.data.id };
    }
    console.error("[resend] Respuesta 200 sin id: no se puede confirmar el envío");
    return { ok: false, reason: "unexpected", status: 200 };
  }

  const reason = reasonForStatus(response.status);
  const detail = await readErrorDetail(response);
  console.error(`[resend] ${response.status} (${reason}) — ${detail}`);
  return { ok: false, reason, status: response.status };
}

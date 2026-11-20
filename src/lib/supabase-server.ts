import "server-only";
import * as z from "zod";

// Escritura en la base de datos con la API REST de Supabase, sin su SDK: una
// petición POST con la clave en la cabecera y la fila en JSON. Mismo patrón
// que resend.ts.
//
// «server-only» rompe el build si este archivo llega a importarse desde un
// componente de cliente: la clave secreta salta toda la seguridad de la base
// y nunca debe viajar al navegador.

// Si la base no contesta en 5 s, se corta: el visitante está esperando, y el
// correo puede rescatar el contacto aunque la base falle.
const REQUEST_TIMEOUT_MS = 5_000;

// Un canal nuevo (el cotizador, en el 3.4) llega con su propia migración, que
// amplía el check de la tabla. Este tipo y ese check cambian juntos.
export type ContactChannel = "formulario";

// Lo que escribe la aplicación: todo menos id y created_at, que pone la base.
// Los opcionales van como null, nunca como "", para que en la tabla «no lo
// dijo» se vea igual en todas las filas.
export type NewContact = {
  channel: ContactChannel;
  sourcePage: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  consentAt: Date;
  policyVersion: string;
};

// Cada motivo pide una reacción distinta: «rejected» es un error de nuestro
// código (la fila violó un check); «auth» y «config» son de configuración;
// «network», «timeout» y «server» son de la base y suelen pasar solos.
export type InsertContactFailureReason =
  | "config"
  | "network"
  | "timeout"
  | "rejected"
  | "auth"
  | "server"
  | "unexpected";

export type InsertContactResult =
  | { ok: true }
  | { ok: false; reason: InsertContactFailureReason; status?: number };

// De la respuesta de error solo se lee «code», el código de Postgres
// (23514 = violó un check). «message» y «details» pueden repetir los valores
// de la fila, y esos valores son datos personales.
const errorBody = z.object({ code: z.string().optional() });

function reasonForStatus(status: number): InsertContactFailureReason {
  // 400, 409 y 422: la fila no cumple las reglas de la tabla. Reintentar no
  // sirve; hay que arreglar el código que la armó.
  if (status === 400 || status === 409 || status === 422) return "rejected";
  // 401 y 403: clave inválida, o la tabla no le da permiso a ese rol.
  if (status === 401 || status === 403) return "auth";
  if (status >= 500) return "server";
  return "unexpected";
}

// Puede no ser JSON (un proxy, una página de error HTML); en ese caso basta
// con el código de estado.
async function readPostgresCode(response: Response): Promise<string> {
  try {
    const parsed = errorBody.safeParse(await response.json());
    if (parsed.success && parsed.data.code) return parsed.data.code;
  } catch {
    // El cuerpo no era JSON.
  }
  return "sin código";
}

// La tabla usa snake_case, la convención de Postgres; TypeScript, camelCase.
// La traducción se hace solo aquí, al armar el cuerpo.
function toRow(contact: NewContact) {
  return {
    channel: contact.channel,
    source_page: contact.sourcePage,
    name: contact.name,
    email: contact.email,
    phone: contact.phone,
    company: contact.company,
    service: contact.service,
    message: contact.message,
    consent_at: contact.consentAt.toISOString(),
    policy_version: contact.policyVersion,
  };
}

export async function insertContact(row: NewContact): Promise<InsertContactResult> {
  const baseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!baseUrl || !secretKey) {
    console.error("[supabase] Falta SUPABASE_URL o SUPABASE_SECRET_KEY en las variables de entorno");
    return { ok: false, reason: "config" };
  }

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/rest/v1/contacts`, {
      method: "POST",
      headers: {
        // Las claves nuevas (sb_secret_…) van solo en «apikey»: no son JWT, y
        // en Authorization se intentarían validar como tales y fallarían.
        apikey: secretKey,
        "Content-Type": "application/json",
        // Sin devolver la fila: no la necesitamos, y así sus datos no viajan
        // de vuelta.
        Prefer: "return=minimal",
      },
      body: JSON.stringify(toRow(row)),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    // fetch solo lanza si no hubo respuesta: sin red, base apagada o tiempo agotado.
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.error(`[supabase] Sin respuesta: ${timedOut ? "tiempo agotado" : "error de red"}`);
    return { ok: false, reason: timedOut ? "timeout" : "network" };
  }

  // 201 es la única confirmación de que la fila quedó guardada. Cualquier
  // otra cosa, incluido otro 2xx, se trata como fallo.
  if (response.status === 201) {
    return { ok: true };
  }

  const reason = reasonForStatus(response.status);
  const code = await readPostgresCode(response);
  console.error(`[supabase] ${response.status} (${reason}) — Postgres ${code}`);
  return { ok: false, reason, status: response.status };
}

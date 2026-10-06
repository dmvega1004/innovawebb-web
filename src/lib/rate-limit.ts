import "server-only";
import { createHmac, randomBytes } from "node:crypto";

// Límite de envíos en memoria del servidor.
//
// LIMITACIÓN IMPORTANTE: en Vercel la memoria es de cada instancia. Si hay
// varias a la vez, o una se recicla, cada una lleva su propia cuenta. Frena el
// abuso ingenuo (alguien que pulsa enviar cien veces), pero no es una garantía
// frente a un ataque decidido. Para eso hace falta un almacén compartido: en
// la fase 3 se moverá a Supabase. Todo el resto del código usa solo
// checkAndRecord y hashKey, así que el cambio queda contenido en este archivo.

// Para cada clave, los instantes (en ms) de los intentos aceptados.
const attempts = new Map<string, number[]>();

// La política de privacidad promete que la IP se borra en 24 horas como máximo.
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Las claves incluyen IP y correos, y no se guardan en claro. Un hash simple
// (SHA-256) no basta: hay unos 4.000 millones de IPv4 posibles, y probarlas
// todas para encontrar cuál da un hash concreto es cuestión de minutos.
// Con HMAC, el hash depende además de una clave secreta, y esta se genera al
// azar al arrancar el servidor y nunca se guarda: sin ella no hay forma de
// recalcularlo, y cuando la instancia se apaga, desaparece con todo lo demás.
const hashSecret = randomBytes(32);

export function hashKey(value: string): string {
  return createHmac("sha256", hashSecret).update(value).digest("hex");
}

function removeStaleKeys(now: number) {
  for (const [key, times] of attempts) {
    const newest = times[times.length - 1] ?? 0;
    if (now - newest > ONE_DAY_MS) {
      attempts.delete(key);
    }
  }
}

/**
 * Comprueba si cabe un intento más para `key` dentro de la ventana y, si cabe,
 * lo anota. Devuelve true si el intento está permitido.
 */
export function checkAndRecord(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();

  // Limpieza en cada llamada para cumplir el plazo de 24 horas. Con el
  // volumen de este formulario recorrer el mapa no cuesta nada.
  removeStaleKeys(now);

  const recent = (attempts.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    attempts.set(key, recent);
    return false;
  }

  recent.push(now);
  attempts.set(key, recent);
  return true;
}

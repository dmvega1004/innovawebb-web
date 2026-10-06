<!--
BORRADOR DE CONTENIDO — Página /contacto

Fuente para que Claude Code construya `src/content/contacto.ts`.

Principio: esta página no tiene que convencer de nada. Quien llega aquí ya
decidió escribir. Su único trabajo es que escribir sea fácil y que quede claro
qué pasa después.
-->

# Contacto

## Encabezado

**Titular:** Empecemos por el diagnóstico.

**Entradilla:** Cuéntanos qué necesitas y en pocos días tendrás un informe con
el estado real de tu operación y una recomendación concreta de por dónde
empezar. Sin compromiso y sin discurso de venta.

---

## El formulario

| Campo | Tipo | Obligatorio | Nota |
|---|---|---|---|
| Nombre | texto | Sí | Mínimo 2 caracteres |
| Correo | email | Sí | Aquí te respondemos |
| Teléfono / WhatsApp | tel | No | Por si prefieres que te llamemos |
| Empresa | texto | No | |
| ¿Qué necesitas? | selección | No | Los cuatro servicios + «Todavía no lo sé» |
| Mensaje | área de texto | Sí | Mínimo 20 caracteres |
| Autorización de datos | casilla | **Sí** | Nunca marcada por defecto |

**Opciones del selector:** Desarrollo web · Software a medida · App móvil ·
IA y automatización · Todavía no lo sé

**Texto de la casilla de autorización:**

> Autorizo el tratamiento de mis datos personales conforme a la
> [política de privacidad](/privacidad).

**Marcador del mensaje:** Cuéntanos qué estás intentando resolver. No hace
falta que sepas la solución — para eso está el diagnóstico.

**Botón:** Enviar mensaje
**Mientras envía:** Enviando…

---

## Mensajes de error

Útiles y en tuteo. Nunca «Campo requerido».

| Campo | Mensaje |
|---|---|
| Nombre vacío | Dinos cómo te llamas |
| Correo vacío | Necesitamos un correo para responderte |
| Correo inválido | Ese correo no parece válido. Revísalo |
| Mensaje corto | Cuéntanos un poco más — con dos líneas nos hacemos una idea |
| Sin autorización | Necesitamos tu autorización para poder responderte |
| Error del servidor | No pudimos enviar tu mensaje. Escríbenos por WhatsApp al +57 300 759 4787 y lo resolvemos |

Ese último es importante: si el formulario falla, el visitante no puede
quedarse sin salida.

---

## Mensaje de éxito

> Reemplaza al formulario, no aparece encima de él.

**Titular:** Mensaje recibido.

**Texto:** Te respondemos en menos de 24 horas hábiles al correo que nos
dejaste. Si es urgente, escríbenos por WhatsApp y lo vemos de una vez.

**Botón secundario:** Escribir por WhatsApp

---

## Columna lateral · Otros canales

**Titular:** O escríbenos directo

| Canal | Valor |
|---|---|
| WhatsApp | +57 300 759 4787 |
| Correo | innovawebb.info@gmail.com |
| Dónde estamos | Bucaramanga, Santander. Trabajamos en remoto para toda Colombia |

### Qué pasa después de que escribas

1. **Te respondemos en menos de 24 horas hábiles.** No es un formulario que cae en un buzón que nadie lee.
2. **Hablamos 30 minutos**, por llamada o WhatsApp, para entender qué necesitas.
3. **Te mandamos el diagnóstico por escrito**, con hallazgos y una recomendación.

**Nota final:** El diagnóstico es gratuito y sin compromiso. Si la conclusión
es que todavía no necesitas contratarnos, te lo decimos.

---

## Correo de confirmación para quien escribe

> ⚠️ **Contenido fijo. Nunca repetir el mensaje que escribió el visitante.**
> Ver la nota de seguridad al final de este archivo.

**Asunto:** Recibimos tu mensaje — InnovaWebb

**Cuerpo:**

> Hola:
>
> Recibimos tu mensaje. Te respondemos en menos de 24 horas hábiles al correo
> desde el que nos escribiste.
>
> Si necesitas algo antes, escríbenos por WhatsApp al +57 300 759 4787.
>
> — InnovaWebb
> innovawebb.com

---

## Correo de aviso interno

**Asunto:** `[Web] Nuevo contacto — {nombre}`

**Cuerpo:** todos los campos del formulario, la fecha y la página desde la que
se envió.

**`replyTo`:** el correo de quien escribió, para poder responder directamente
desde Gmail.

---

<!--
NOTA DE SEGURIDAD — por qué la confirmación es de contenido fijo

Si el correo de confirmación repitiera el mensaje que escribió el visitante,
cualquiera podría:

  1. Poner la dirección de un tercero en el campo «correo»
  2. Escribir lo que quisiera en el campo «mensaje»
  3. Conseguir que innovawebb.com le envíe ese texto a esa persona

Eso convierte el formulario en un reenviador de spam con tu reputación de
dominio. El resultado es que Gmail y Outlook empiecen a marcar como spam todo
lo que salga de innovawebb.com — incluidos los correos de FixTrack Pro, que
usan la misma cuenta de Resend.

Con contenido fijo, lo peor que alguien puede lograr es que un tercero reciba
un aviso genérico. Para cerrar también eso, hace falta limitar los envíos por
dirección de destino, no solo por IP.
-->

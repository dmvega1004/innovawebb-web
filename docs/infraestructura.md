# Infraestructura y cuentas del proyecto

Registro de los servicios del proyecto: qué está contratado, dónde y en qué estado.

> **Este archivo no contiene secretos.** Ninguna clave, token o contraseña se
> escribe aquí ni en ningún archivo del repositorio. Las credenciales viven en
> `.env.local` (que Git ignora) y en el panel de cada servicio.

Última actualización: 1 de octubre de 2026

---

## Dominio

| Dato | Valor |
|---|---|
| Dominio | **innovawebb.com** |
| Registrador | Porkbun |
| Registrado | 2 de octubre de 2026 |
| Vence | **2 de octubre de 2027** |
| Renovación automática | ✅ activada |
| Privacidad WHOIS | ✅ activada |
| Bloqueo de transferencia | ✅ activado |
| Precio | 11,08 USD/año (registro y renovación iguales) |
| Correo de la cuenta | innovawebb.info@gmail.com |

**Pendiente en F1:** apuntar los DNS a Vercel. Porkbun no obliga a usar sus
servidores de nombres, así que se podrá hacer directo o pasando por Cloudflare.

**Nota:** Verisign sube la tarifa mayorista el 1 de noviembre de 2026. Renovar
por varios años antes de esa fecha fijaría el precio actual. No es urgente, pero
conviene decidirlo antes de noviembre.

**Otros dominios en la misma cuenta** (no son de este proyecto, pero conviene
tenerlos localizados): `fixtrackpro.com` (vence 2027-08-23) y `taelcosystems.com`
(vence 2027-09-23).

---

## Datos legales

Para el pie del sitio, la política de tratamiento de datos y las cuentas de
cobro.

| Dato | Valor | ¿Público? |
|---|---|---|
| Razón social | David Mateo Vega Cortés | Sí |
| NIT | 1098800301-2 | Sí |
| Nombre comercial | InnovaWebb (registrado en el RUT) | Sí |
| Ciudad | Bucaramanga, Santander, Colombia | Sí |
| Tipo de contribuyente | Persona natural | Sí |
| Responsabilidad tributaria | **49 — No responsable de IVA** | Sí |
| Actividad económica principal | 6201 — Desarrollo de sistemas informáticos | — |
| Dirección | Residencial | **No publicar** |

**Por qué la dirección no se publica:** es un domicilio particular. Un cliente
corporativo necesita el NIT para crearte como proveedor, no la calle. La
dirección completa va en la cuenta de cobro, que es donde corresponde.

**Consecuencia en los precios:** al no ser responsable de IVA, no se cobra. La
nota de precios no debe decir «sin IVA» —que se lee como «le sumarán 19%»—
sino que el valor mostrado es el final.

### Pendiente de consultar con un contador

- Porcentaje de **retención en la fuente** que aplicarán los clientes empresa, y
  si los precios publicados se entienden antes o después de retenciones
- **Topes anuales** para mantener la condición de no responsable de IVA
- Cuándo conviene constituirse como S.A.S. en vez de seguir como persona
  natural

---

## Repositorio

| Dato | Valor |
|---|---|
| Plataforma | GitHub |
| Repositorio | `dmvega1004/innovawebb-web` |
| Visibilidad | Privado |
| Rama principal | `main` |
| Acceso | Clave SSH ed25519 en `~/.ssh/id_ed25519` |

---

## Entorno local

| Dato | Valor |
|---|---|
| Node.js | 24 LTS (fijado en `.nvmrc`) |
| Gestor de versiones | fnm, con `--use-on-cd` |
| Gestor de paquetes | pnpm 11.5.1 (fijado en `package.json`) |
| Sistema | macOS 26.5.2 · Apple Silicon |

---

## Pendiente de contratar

| Servicio | Para qué | Cuándo | Costo |
|---|---|---|---|
| **Vercel Pro** | Alojar el sitio. El plan Hobby es solo para uso no comercial | F1 | 20 USD/mes |
| **Resend** | Correo del formulario de contacto | F1 | Gratis hasta 3.000 correos/mes |
| **Supabase** | Base de datos, autenticación y archivos | F3 | Gratis al inicio · 25 USD/mes en F4 |
| **Railway** | Solo si algún proceso supera los 60 s o debe estar siempre encendido | F5 si aplica | 0–20 USD/mes |

---

## Correo del dominio

Todavía sin configurar. En F1 hay que decidir entre un buzón real
(`hola@innovawebb.com`, con Google Workspace o Zoho) y un dominio de envío
configurado solo para los correos automáticos del sitio.

En ambos casos harán falta los registros **SPF**, **DKIM** y **DMARC** en el DNS.
Sin ellos, los correos del formulario acabarán en spam.

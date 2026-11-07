# Infraestructura y cuentas del proyecto

Registro de los servicios del proyecto: qué está contratado, dónde y en qué estado.

> **Este archivo no contiene secretos.** Ninguna clave, token o contraseña se
> escribe aquí ni en ningún archivo del repositorio. Las credenciales viven en
> `.env.local` (que Git ignora) y en el panel de cada servicio.

Última actualización: 6 de noviembre de 2026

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

**Hecho en F1:** los DNS apuntan a Vercel y el sitio está en producción en
`innovawebb.com`. [PENDIENTE: anotar si se hizo directo en Porkbun o pasando
por Cloudflare]

Registros TXT de verificación que viven en este DNS y **no se borran**: el de
Resend (dominio de envío) y el de Google Search Console (propiedad de dominio).
Si se borran, el servicio correspondiente deja de reconocer el dominio.

**Nota:** Verisign subió la tarifa mayorista de los `.com` un 7 % el 1 de
noviembre de 2026 (de unos 10,26 a 10,97 USD). **Se decidió no renovar por
adelantado:** el ahorro era de unos 70 centavos de dólar por dominio al año. Los
dominios siguen pagos hasta octubre de 2027 y con renovación automática.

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
| Carpeta local | `~/Developer/innovawebb-web` |

**El repositorio no va en `~/Documents`.** Hasta el 26-10-2026 vivía ahí, y
iCloud bloqueaba `.next` y dejaba los builds colgados. La historia completa
está en `errores-comunes.md`.

---

## Entorno local

| Dato | Valor |
|---|---|
| Node.js | 24 LTS (fijado en `.nvmrc`) |
| Gestor de versiones | fnm, con `--use-on-cd` |
| Gestor de paquetes | pnpm 11.5.1 (fijado en `package.json`) |
| Sistema | macOS 26.5.2 · Apple Silicon |
| Docker Desktop | Contenedores para Supabase local. Motor 29.7.2 |
| CLI de Supabase | 3.0.0 (fijada en `package.json`), con Postgres 17 en `supabase/config.toml` |

---

## Servicios en uso

| Servicio | Para qué | Estado |
|---|---|---|
| **Vercel** | Alojar el sitio, y también `fixtrack-pro` y `taelco-ecommerce` | En producción. **Plan Pro**, 20 USD al mes con 20 USD de uso incluido; el ciclo se renueva el día 24. Si un cobro falla, hay **14 días** para pagar antes de que se pausen los despliegues de las tres páginas (vivido en octubre de 2026, pagado el 06-11-2026) |
| **Resend** | Correo del formulario de contacto | Dominio de envío verificado por DNS. Plan: [PENDIENTE: confirmar] |
| **Google Search Console** | Indexación y búsquedas | Propiedad de dominio verificada por DNS. Sitemap enviado el 18-10-2026, 16 URLs descubiertas |
| **Google Business Profile** | Resultados locales | Verificado como negocio de área de servicio, **sin dirección pública** |

## Pendiente de contratar

| Servicio | Para qué | Cuándo | Costo |
|---|---|---|---|
| **Supabase** | Base de datos, autenticación y archivos | F3 | Gratis al inicio · 25 USD/mes en F4 |
| **Railway** | Solo si algún proceso supera los 60 s o debe estar siempre encendido | F5 si aplica | 0–20 USD/mes |

---

## Correo del dominio

Los correos automáticos del formulario salen por Resend, con el dominio de
envío verificado. [PENDIENTE: confirmar si existe además un buzón real tipo
`hola@innovawebb.com`, con Google Workspace o Zoho]

En ambos casos harán falta los registros **SPF**, **DKIM** y **DMARC** en el DNS.
Sin ellos, los correos del formulario acabarán en spam.

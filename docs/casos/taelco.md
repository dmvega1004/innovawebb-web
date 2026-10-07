<!--
Caso de éxito TAELCO para el sitio de Innovawebb.
Copiar a docs/casos/taelco.md en el proyecto de Innovawebb.
Los textos entre [CONFIRMAR: ...] son datos que solo tú conoces: complétalos o bórralos
antes de publicar. Nada de este archivo está inventado; lo que no se ha medido dice «no medido».
-->

# TAELCO: tienda en línea y vitrina de servicios técnicos

## Ficha

| Campo | Valor |
|---|---|
| Cliente | TAELCO Systems S.A.S. |
| Sector | Automatización de accesos, control de acceso y seguridad electrónica (Bucaramanga, Colombia) |
| Tamaño del cliente | 9 personas: dos cuadrillas técnicas, un ingeniero coordinador, desarrollo y administración |
| Tipo de proyecto | Sitio web con tienda en línea y panel de administración (software a medida) |
| Duración | Unos 2 meses de desarrollo activo (agosto a octubre de 2026). Fase 1 en cierre: falta conectar la pasarela de pagos |
| Año | 2026 |
| ¿Sigue activo? | Sí, en producción y con mantenimiento continuo |
| ¿Permiso para publicar con nombre? | Pendiente de pedir |
| URL pública | https://taelcosystems.com |

---

## 1. El problema, antes de ti

TAELCO llevaba seis años instalando y manteniendo portones automáticos, control de acceso
y sistemas eléctricos en el área metropolitana de Bucaramanga, con clientes como
contratistas del sector eléctrico, zonas francas, centros comerciales y conjuntos
residenciales. Pero en internet no existía como empresa: no tenía sitio web, ni dominio, ni
correo corporativo, y su presencia digital era una página de Facebook e Instagram con el
nombre de un solo servicio.

Eso le costaba en tres frentes:

- **Ventas de equipos.** Quien buscaba un motor para portón o un lector biométrico no
  encontraba un catálogo con precios ni fichas técnicas. Cada consulta era una
  conversación de WhatsApp que empezaba de cero.
- **Credibilidad con empresas.** Para un cliente corporativo, una empresa sin sitio ni
  correo propio parece más pequeña de lo que es. El trabajo real (subestaciones, redes
  contra incendio, tableros eléctricos) no se veía en ninguna parte.
- **Dependencia.** Cualquier cambio de contenido habría dependido de un desarrollador.

[CONFIRMAR: si recuerdas una frase literal de TAELCO describiendo el problema, va aquí.]

## 2. Por qué te buscaron a ti

[CONFIRMAR: cómo llegó el proyecto. Referido, relación previa con el equipo de TAELCO,
etc.]

Lo que se pidió al principio fue **una tienda en línea para vender equipos**. En el
camino quedó claro que el negocio es **híbrido**: la mayoría de los ingresos vienen de
servicios técnicos en la zona (instalación, reparación y mantenimiento), y la mayoría de
los clientes no compra en el carrito, sino que escribe por WhatsApp. El proyecto terminó
siendo tienda nacional + vitrina de servicios locales + herramienta interna de gestión.

## 3. Qué construiste

**Para el cliente de TAELCO:**

- Una **tienda en línea** con catálogo por categorías y marcas (ZKTeco, BFT, ACCESSMATIC,
  PPA, LiftMaster), fichas técnicas descargables y selector de modelo con precio y stock
  por variante.
- **Equipos industriales "bajo cotización"**, sin precio público, con solicitud directa por
  WhatsApp o formulario.
- **Compra como invitado**, sin crear cuenta, con el flete cotizado aparte según el destino.
- **Seis páginas de servicios** (mantenimiento preventivo, reparación, instalación,
  fabricación de portones, control de acceso y alarmas, motobombas y tableros eléctricos),
  cada una con su galería de trabajos reales y los proyectos relacionados.
- **Portafolio de proyectos** contado como caso: el problema, la solución y las fotos del
  antes y el después.
- Botón de WhatsApp en todo el sitio, con mensajes precargados según la página.

**Para el equipo de TAELCO, un panel de administración** donde, sin saber programar:

- Ven y gestionan **pedidos, cotizaciones, mensajes y suscriptores**, y contactan al
  cliente por WhatsApp o correo con un clic.
- **Cargan y editan productos**, con fotos, modelos, fichas en PDF y alertas de stock bajo.
- **Publican proyectos y fotos de trabajos** en la página del servicio que corresponde, el
  mismo día que terminan el trabajo.

Además: dominio y correos corporativos (contacto@, ventas@), avisos por correo de cada
pedido y cotización, perfil de Google Business corregido y sitio verificado en Google
Search Console.

## 4. La decisión difícil

**Medir WhatsApp, no solo el carrito.** Una tienda se mide por ventas en línea, pero en
TAELCO la mayoría de los clientes escribe por WhatsApp. Si solo se medía el carrito, la
analítica iba a decir que el sitio no generaba clientes, y eso habría sido falso. Por eso
cada botón de WhatsApp y de llamada del sitio registra desde qué página se hizo el clic, y
los mensajes que llegan desde un anuncio de Google se marcan con una referencia. Así TAELCO
puede saber, en su propio WhatsApp, qué conversaciones vinieron de la publicidad.

**Independencia antes que velocidad.** Cargar los primeros productos directamente en la
base de datos era más rápido, y así se hizo al principio. Pero dejaba a TAELCO dependiendo
del desarrollador para cambiar un precio. Se decidió construir el panel completo de
productos, proyectos y galería, aunque retrasara la pasarela de pagos: un sitio que el
cliente no puede actualizar envejece en semanas.

**Lo que no se publica.** Varios de los trabajos más fuertes de TAELCO son para
contratistas de grandes empresas. Se estableció como regla que ningún cliente se nombra sin
autorización escrita y que las fotos se recortan para no mostrar placas, caras ni logos.
El portafolio cuenta el trabajo ("una subestación eléctrica en Floridablanca") sin exponer
a nadie.

## 5. El resultado

- Métrica antes: no medido (no existía sitio web).
- Métrica después: no medido todavía. La analítica (Google Analytics 4) está activa desde
  septiembre de 2026 y mide visitas, clics a WhatsApp y teléfono por página, formularios y
  pedidos.
- En cuánto tiempo: el sitio pasó de no existir a estar en producción, con dominio propio,
  en unos 2 meses.
- Cómo se medirá: clics a WhatsApp y contactos mensuales en GA4, y conversaciones con la
  referencia de Google Ads en el WhatsApp de TAELCO.

Resultados verificables hoy:

- TAELCO publica productos, proyectos y fotos de trabajos **sin depender del
  desarrollador**.
- El sitio aparece en Google con su dominio propio, y los datos estructurados de productos
  y negocio local se validan sin errores en Search Console.
- Cada pedido o cotización llega por correo al equipo y al cliente.

[CONFIRMAR: actualizar esta sección con las cifras de los primeros 30 a 60 días: visitas,
clics a WhatsApp, cotizaciones recibidas y ventas cerradas.]

## 6. Qué dijo el cliente

[CONFIRMAR: pedir a Jhon Rangel (fundador) un mensaje corto, aunque sea por WhatsApp, y su
permiso para publicarlo con nombre y empresa.]

## 7. Tecnología usada

- Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zustand (carrito)
- Backend: Server Actions de Next.js, con validación de precios y stock en el servidor
- Base de datos: Supabase (PostgreSQL con seguridad a nivel de fila, almacenamiento de
  imágenes y documentos, inicio de sesión por enlace mágico para el panel)
- Infraestructura: Vercel (despliegue continuo desde GitHub), dominio en Porkbun
- Otros servicios: Resend (correos transaccionales), Google Analytics 4 con Consent Mode v2,
  Google Search Console, Google Business Profile, Google Ads (en preparación), Wompi
  (pasarela de pagos, en integración)

## 8. Imágenes disponibles

| Archivo | Qué muestra | ¿Datos sensibles? |
|---|---|---|
| taelco-01-home-desktop.png | Inicio en escritorio, primera pantalla | No |
| taelco-02-servicios-desktop.png | Página general de servicios | No |
| taelco-03-servicio-motobombas.png | Página de un servicio con galería de trabajos | No (fotos ya anonimizadas) |
| taelco-04-ficha-producto.png | Ficha del InBio Pro Plus con selector de modelo | No |
| taelco-05-proyecto.png | Un proyecto con problema, solución y fotos | No |
| taelco-06-mobile-home.png | Inicio en celular | No |
| taelco-07-mobile-ficha.png | Ficha de producto en celular | No |
| taelco-08-panel-productos.png | Lista de productos del panel | No |
| taelco-09-panel-formulario.png | Formulario de producto con variantes | No |
| taelco-10-panel-galeria.png | Módulo de galería por servicio | No |
| taelco-11-panel-pedidos.png | Lista de pedidos | **Sí: nombres, correos y teléfonos. Usar solo con datos de prueba o difuminados** |

## 9. Pendientes

- [ ] Pedir permiso a TAELCO para publicar el caso con nombre y logo
- [ ] Anonimizar capturas con datos reales (pedidos, cotizaciones, mensajes, correo del panel)
- [ ] Conseguir la métrica de resultado (primeros 30 a 60 días de GA4)
- [ ] Conseguir testimonio de Jhon Rangel
- [ ] Completar la sección 2 (cómo llegó el proyecto)
- [ ] Actualizar la ficha cuando la pasarela de pagos esté activa

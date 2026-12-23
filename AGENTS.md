<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# InnovaWebb · Convenciones del proyecto

Sitio web corporativo de **InnovaWebb**, agencia colombiana de desarrollo de
software, web y soluciones con IA. El sitio es a la vez la carta de presentación
y la demostración técnica de lo que la agencia vende: si es lento o descuidado,
el argumento comercial se cae.

El autor está aprendiendo desarrollo. Prioriza código **claro y explicable** por
encima de código ingenioso. Si hay dos formas de hacer algo y una es más legible,
usa esa.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 · App Router |
| UI | React 19 |
| Lenguaje | TypeScript (modo estricto) |
| Estilos | Tailwind CSS v4 (configuración en CSS con `@theme`) |
| Paquetes | **pnpm** — nunca npm ni yarn en este repositorio |
| Despliegue | Vercel · **temporalmente en Netlify** (ver «Despliegue temporal en Netlify») |
| Node | 24 LTS (fijado en `.nvmrc`) |

## Idioma

- **Textos visibles para el usuario: español de Colombia.** Sin anglicismos
  innecesarios ni mayúsculas al estilo inglés (se escribe «Software a medida», no
  «Software a Medida»).
- **Identificadores de código en inglés**: nombres de variables, funciones,
  componentes y archivos. Es la convención universal y evita mezclas feas con las
  APIs de React.
- **Comentarios en español**, y solo cuando expliquen el *porqué*. Si el código
  necesita un comentario para explicar *qué* hace, reescríbelo.
- **Mensajes de commit en español**, con prefijo convencional:
  `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`

## Identidad visual

Estos son los únicos colores del proyecto. No inventes variantes ni uses la
paleta por defecto de Tailwind.

| Token | HEX | Uso |
|---|---|---|
| Cian InnovaWebb | `#00B7D0` | Marca: isotipo, fondos, iconos, gráficos, subrayados. **Nunca texto sobre blanco** |
| Cian Interacción | `#0091A6` | Estados hover y pressed de elementos cian |
| Cian Texto | `#007A8C` | Cian cuando es **texto** sobre fondo claro |
| Azul Tinta | `#0B1F2E` | Titulares, texto, fondos oscuros. Sustituye al negro |
| Magenta Acción | `#D81B60` | Acento único: botones principales y CTA. Uso escaso |
| Gris Acero | `#5F7285` | Texto secundario, etiquetas |
| Gris Bruma | `#F4F8FA` | Fondos de sección y tarjetas |
| Blanco | `#FFFFFF` | Fondo base |
| Rojo Error | `#B91C1C` | **Solo** mensajes de error de formulario (6,47:1) |

**El magenta nunca se usa para errores.** Es el color de la acción: si el botón
de enviar y el mensaje de error comparten color, el usuario no distingue qué es
qué. Por eso existe un token aparte.

**Y el color nunca es la única señal de un error.** Todo error lleva además
icono y texto, porque hay gente que no distingue el rojo del gris. Es un
requisito de accesibilidad (WCAG 1.4.1), no una preferencia.

**Proporción:** 60% blanco y neutros · 25% tinta · 12% cian · 3% magenta.
El error típico es usar el color de marca en todo; el cian pierde fuerza si cubre
media pantalla, y si el magenta aparece dos veces en una pantalla ya no señala
nada.

### Excepción explicada: el verde de WhatsApp

El botón flotante de WhatsApp usa **`#25D366`** (`bg-whatsapp`), un color que
no es de la marca. Es una decisión deliberada, no un descuido: la función del
botón es que se reconozca al instante, y nadie duda de qué hace un círculo verde
con ese glifo. En tinta o en cian sería un botón más que hay que leer.

La excepción es estrecha:

- **Solo en `WhatsAppButton`.** Los demás enlaces a WhatsApp (pie, cierres,
  `/contacto`) siguen con los colores del sitio.
- **No es un segundo acento.** El magenta sigue siendo la única acción
  principal de cada pantalla.
- **Glifo en tinta, nunca en blanco**: tinta sobre verde da 8,47:1; blanco
  sobre verde, 1,98:1.
- **Anillo de 2 px en tinta** en los dos temas. Sobre fondo claro el verde solo
  da 1,98:1 contra el blanco, y el anillo es lo que delimita el botón
  (16,80:1); sobre fondo oscuro el borde verde/tinta ya da 8,47:1.
- **Cada página le pasa su mensaje precargado** (`src/content/whatsapp.ts`).
  Es la medición del sitio: el primer mensaje dice desde qué página llegó la
  persona. Una página nueva necesita su mensaje propio.

### Contraste — reglas verificadas

Medidas reales de contraste WCAG sobre blanco. El mínimo AA es **4,5:1** para
texto normal y **3:1** para texto grande (24 px o 18,66 px en negrita).

| Color | Contraste sobre blanco | Texto normal | Texto grande |
|---|---|---|---|
| Cian `#00B7D0` | 2,42:1 | ❌ | ❌ |
| Cian Interacción `#0091A6` | 3,75:1 | ❌ | ✅ |
| Cian Texto `#007A8C` | 5,05:1 | ✅ | ✅ |
| Gris Acero `#5F7285` | 4,96:1 | ✅ | ✅ |
| Azul Tinta `#0B1F2E` | 16,80:1 | ✅ | ✅ |

Y para el magenta, que se usa como **fondo** de botón con texto blanco encima:

| Fondo | Texto blanco encima | AA |
|---|---|---|
| Magenta `#D81B60` | 4,95:1 | ✅ |
| ~~`#E8256B`~~ (valor anterior, retirado) | 4,28:1 | ❌ |

**Reglas de obligado cumplimiento:**

- **El cian de marca `#00B7D0` nunca se usa como color de texto sobre fondo
  claro.** Es para rellenos, iconos, gráficos, subrayados y fondos.
- Para texto en cian sobre blanco, usar siempre **`#007A8C`**.
- **Sobre fondo cian `#00B7D0` se escribe en tinta `#0B1F2E` (6,95:1), nunca en
  blanco (2,42:1).** Es la combinación más intuitiva y la que más falla.
- Nunca magenta sobre cian. El cian sobre tinta sí funciona (6,95:1): es el
  color de los enlaces en el tema oscuro.

Si dudas del contraste de una combinación nueva, mídela antes de usarla. La
percepción visual no sirve: el blanco sobre cian parece perfectamente legible y
no lo es.

### Tokens semánticos y tema oscuro

El sitio sigue el tema del sistema con `prefers-color-scheme`: sin interruptor,
sin JavaScript y sin guardar preferencia.

**Los componentes no usan la paleta para los papeles que cambian con el tema:
usan tokens semánticos.** Se definen en `src/app/globals.css` dentro de
`@theme`, y se reasignan una sola vez bajo
`@media (prefers-color-scheme: dark)`. El cian sigue siendo cian en los dos
temas; lo que cambia es qué color de la paleta hace cada papel.

| Token | Papel | Claro | Oscuro |
|---|---|---|---|
| `surface` | Fondo de página | Blanco | Azul Tinta |
| `surface-muted` | Secciones y tarjetas atenuadas | Gris Bruma | Tinta Suave |
| `surface-inverse` | Pie y bandas de contraste | Azul Tinta | Tinta Suave |
| `surface-inverse-raised` | Tarjetas dentro de una banda | Tinta Suave | Azul Tinta |
| `fg` | Texto principal | Azul Tinta | Blanco |
| `fg-muted` | Texto secundario, borde de campo | Gris Acero | Gris Acero Claro |
| `fg-accent` | Enlaces y texto en cian | Cian Texto | Cian InnovaWebb |
| `focus` | Indicador de foco | Cian Texto | Cian InnovaWebb |
| `danger` | Errores de formulario | Rojo Error | Rojo Error Claro |

Reglas de uso:

- **Bordes finos: `border-fg/10`**, no un token propio. Es tinta al 10 % en
  claro y blanco al 10 % en oscuro.
- **Se queda en paleta** lo que no cambia de papel: cian de marca en rellenos,
  bordes, subrayados y viñetas; el magenta del botón; tinta sobre fondo cian.
- **Dentro de `surface-inverse` el texto es siempre claro** (`text-white`,
  `text-brand-mist`), porque ese fondo es oscuro en los dos temas. No uses
  `text-fg` ahí: en oscuro sería blanco, pero en claro sería tinta sobre tinta.
- **`dark:` solo cuando ningún token lo resuelve**, y con un comentario que
  diga por qué. Hoy hay un caso: el logo de la cabecera, porque un token de
  color no puede cambiar un archivo SVG.
- **Las capturas de producto no se alteran** en oscuro: ni filtros, ni brillo,
  ni inversión. Llevan `border border-fg/10` para integrarse.

Dos colores de paleta existen solo para el tema oscuro. Tienen el mismo tono que
su original, con la luminosidad justa para llegar a 5:1 sobre Tinta Suave:

| Token | HEX | Sobre blanco |
|---|---|---|
| Gris Acero Claro | `#95A4B3` | 2,55:1 ❌ — nunca en claro |
| Rojo Error Claro | `#ED8686` | 2,51:1 ❌ — nunca en claro |

#### Contraste — tema oscuro, medido

El tema oscuro tiene dos superficies, Azul Tinta `#0B1F2E` y Tinta Suave
`#16354A`. **Un color pasa solo si pasa sobre las dos.**

| Color | Sobre tinta | Sobre Tinta Suave | Texto normal | Texto grande |
|---|---|---|---|---|
| Blanco `#FFFFFF` | 16,80:1 | 12,79:1 | ✅ | ✅ |
| Gris Bruma `#F4F8FA` | 15,73:1 | 11,97:1 | ✅ | ✅ |
| Cian `#00B7D0` | 6,95:1 | 5,29:1 | ✅ | ✅ |
| Rojo Error Claro `#ED8686` | 6,69:1 | 5,09:1 | ✅ | ✅ |
| Gris Acero Claro `#95A4B3` | 6,59:1 | 5,02:1 | ✅ | ✅ |
| Cian Interacción `#0091A6` | 4,48:1 | 3,41:1 | ❌ | ✅ |
| Magenta `#D81B60` | 3,40:1 | 2,59:1 | ❌ | ❌ |
| Gris Acero `#5F7285` | 3,39:1 | 2,58:1 | ❌ | ❌ |
| Cian Texto `#007A8C` | 3,33:1 | 2,53:1 | ❌ | ❌ |
| Rojo Error `#B91C1C` | 2,60:1 | 1,98:1 | ❌ | ❌ |

**Reglas del tema oscuro:**

- **En oscuro el cian de marca sí es texto**, justo al revés que en claro. Cian
  Texto `#007A8C`, en cambio, no llega: es un color para fondo claro.
- **Gris Acero y Rojo Error no sirven sobre fondo oscuro.** Por eso existen sus
  versiones claras, y por eso los componentes usan `fg-muted` y `danger`.
- **El foco cambia de color con el tema**: Cian Texto sobre Tinta Suave da
  2,53:1, por debajo del 3:1 que WCAG pide al indicador de foco.
- **El magenta nunca es texto** en ningún tema. Como fondo de botón con texto
  blanco da 4,95:1 en los dos, porque ese contraste no depende de la superficie.
- La tabla viva de los dos temas está en `/estilos`.

### Tipografía

- **Poppins** para titulares y etiquetas. Pesos 500 y 700 únicamente.
- **Lato** para texto corrido. Pesos 400 y 700.
- Se cargan con `next/font/google`, nunca con `<link>` a Google Fonts.
- Máximo **tres tamaños de texto por pantalla**. La jerarquía se construye con
  peso y espacio, no acumulando tamaños.

### Marca y nombres propios

- Nombre: **InnovaWebb** (dos bes). Nunca «Innova Webb» ni «InnovaWeb».
- **TAELCO SYSTEMS** en texto corrido; **TAELCO SYSTEMS S.A.S.** solo en la
  atribución del testimonio, donde se nombra a la entidad legal.
- **FixTrack Pro** — dos palabras, con la T mayúscula. Nunca «Fixtrack».
- Razón social de InnovaWebb: **David Mateo Vega Cortés** · NIT 1098800301-2 ·
  Bucaramanga, Santander. **Nunca publicar la dirección**: es un domicilio
  particular.

### Trato al lector

**Todo el sitio tutea.** Sin excepciones y sin mezclar: «el valor que ves», no
«el valor que ve». Si un texto de origen viene en usted, se convierte.
- Descriptor del logo: `DESARROLLO WEB & IA`
- Eslogan de campaña (fuera del logo): «Tecnología que se ve en tu web.»
- Los archivos del logo viven en `public/`.

## Arquitectura

### Server y Client Components

**Todo es Server Component por defecto.** Añade `"use client"` únicamente cuando
el componente necesite estado, eventos del navegador, efectos o APIs del
navegador — y pon la directiva en el componente **más pequeño posible**, nunca en
una página entera.

Si dudas, déjalo como Server Component: Next.js dará un error explícito si de
verdad hace falta el cliente.

### Estructura de carpetas

```
src/app/              rutas; cada carpeta es una URL
src/components/ui/    piezas básicas reutilizables (botón, tarjeta, input)
src/components/       bloques de sección (hero, lista de servicios, CTA)
src/lib/              lógica, utilidades, validaciones
public/               logos, favicons, imágenes estáticas
content/blog/         artículos del blog en MDX; el nombre del archivo es la URL
docs/                 documentación de estudio — no tocar sin pedirlo
```

### Convenciones de código

- Archivos de componente en `PascalCase.tsx`; utilidades en `kebab-case.ts`.
- Un componente por archivo. Export nombrado, salvo `page.tsx` y `layout.tsx`,
  que exigen `export default`.
- **Prohibido `any`.** Si el tipo no es obvio, decláralo explícitamente.
- Importa siempre con el alias `@/`, nunca con rutas relativas largas (`../../`).
  La única excepción es `@blog/`, que apunta a `content/blog/`: los artículos
  viven fuera de `src/` y `@/content` ya es el contenido de las páginas.
- Imágenes con `next/image`, nunca `<img>`.
- Enlaces internos con `next/link`, nunca `<a href>`.

### Blog

- **Un artículo es un archivo** `content/blog/<slug>.mdx` con `title`,
  `description` (160 caracteres como máximo) y `date` en el frontmatter. El
  listado, el sitemap y el RSS se generan leyendo la carpeta
  (`src/lib/blog.ts`); si falta un dato, el build falla.
- **El estilo de cada elemento** está en `src/mdx-components.tsx`.
- **Todo bloque de código declara su lenguaje**, aunque sea ` ```text `.
- **El resaltado usa solo `fg`, `fg-muted` y `fg-accent`** sobre
  `surface-muted` (globals.css). Están medidos sobre ese fondo en los dos
  temas; un cuarto color habría que medirlo antes.
- **`/blog` debe quedar bajo el umbral de los 14.600 bytes**; los artículos
  pueden cruzarlo, con una excepción: «Optimicé la página equivocada» habla
  justamente del umbral, y un artículo que lo explica no puede incumplirlo.

### Datos estructurados (JSON-LD)

Se generan en `src/lib/structured-data.ts` y se pintan con
`src/components/ui/JsonLd.tsx`.

- **Toda página interna nueva lleva sus migas de pan**:
  `<JsonLd data={breadcrumbJsonLd([...])} />` al final de la página. Los
  nombres salen del menú con `getNavLink()`, nunca escritos a mano: si la ruta
  no existe, el build falla en vez de publicar una miga rota. La portada no
  lleva, porque Inicio ya es el primer eslabón de todas las demás.
- **El negocio (`ProfessionalService`) se declara una sola vez**, en el layout
  raíz. Lo que quiera citarlo, como el proveedor de un servicio, usa su `@id`
  en lugar de repetir los datos.
- **Debe coincidir con el perfil de Google Business.** Las áreas de servicio y
  el horario viven en `src/content/contacto.ts`; si cambian, se cambian allí y
  en el perfil el mismo día.
- **Sin dirección postal**: solo ciudad, departamento y país. Es un negocio de
  área de servicio y la dirección es un domicilio particular.
- **No se declara nada que no exista**: ni valoraciones, ni reseñas, ni número
  de empleados, ni fecha de fundación.

## Calidad obligatoria

Todo lo que se genere debe cumplir esto antes de darse por hecho:

- Funciona en móvil (360 px de ancho) y en escritorio.
- Navegable con teclado; foco visible.
- Imágenes con `alt` descriptivo, no genérico.
- Un solo `<h1>` por página, y jerarquía de encabezados sin saltos.
- Cero errores y cero avisos en la consola.
- `pnpm build` pasa sin errores de TypeScript.

### El umbral de los 14.600 bytes

**El HTML de cada página, comprimido y con cabeceras, debe quedar por debajo de
14.600 bytes.** No es un número estético: es lo que cabe en la primera ventana
de congestión de TCP (10 paquetes de unos 1.460 bytes). El servidor manda esa
primera tanda sin esperar respuesta. Si el documento no cabe, el resto espera
un viaje de ida y vuelta completo, y en la red móvil que simula Lighthouse eso
son 150 ms más de FCP y de LCP.

Se comprobó en el sprint de datos estructurados. `/casos/taelco` pasó de
13.745 a 14.871 bytes en local, y su FCP y su LCP subieron exactamente 150 ms:
de 97 a 96. Lo que cuenta no es el tamaño de lo añadido, sino si cruza la
línea. Un kilobyte de más puede no costar nada, o costar un viaje entero.

- **Mídelo como lo sirve Vercel**, con Brotli y contra producción, sumando
  cuerpo y cabeceras. En local `next start` comprime con gzip, que pesa más:
  sirve para comparar antes y después, no para la cifra absoluta.

  ```sh
  curl -s -o /dev/null -H 'Accept-Encoding: br' \
    -w '%{size_download} + %{size_header}\n' https://innovawebb.com/servicios
  ```

- **El factor de calibración Brotli local → Vercel no es único.** Varía entre
  1,056 y 1,073 según la página (medido en seis páginas el 26-10-2026). Para
  estimar se usa **1,073**, el máximo observado, porque el error que importa es
  el que te hace cruzar el umbral sin saberlo — y en las dos últimas mediciones
  la realidad pesó más que la estimación, +74 y +12 bytes. El máximo se revisa
  cuando haya más páginas medidas. La estimación sirve para decidir antes de
  desplegar; la cifra que vale sigue siendo la de `curl` contra producción.
- **En local se comprime con Brotli de calidad 4**, sobre el HTML que sirve
  `next start`: `brotli -c -q 4 pagina.html | wc -c`. Con esa calidad el
  factor contra producción cae en el rango de arriba (1,056–1,073); con
  calidad 11, la que usa `brotli` si no se le indica otra, sale cerca de 1,26,
  y la estimación deja de servir.
- **Lo que se pinta en el servidor cuenta dos veces.** El App Router repite el
  contenido en los datos de React que van al final del HTML. Un párrafo de
  500 bytes añade cerca del doble antes de comprimir.
- **Antes de crecer una página, mira cuánto margen le queda.** `/servicios`
  tenía 410 bytes antes de los datos estructurados y los superó con ellos;
  FixTrack Pro llegó a quedar a 7 bytes y desde el 26-10-2026 tiene 293. Si una
  página ya cruzó, lo que añadas no empeora la ventana, pero sí el total.
- **El artículo «Optimicé la página equivocada» está a 112 bytes del umbral.**
  No se le añade ni una línea sin medir antes. Es la excepción a la regla de
  que los artículos pueden cruzarlo: cuenta cómo no cruzarlo.

## Movimiento

El sitio se mueve poco y con propósito. Lo que hay:

- La red de nodos del encabezado de la portada
  (`src/components/NodeNetwork.tsx`).
- El revelado al hacer scroll (clase `reveal-on-scroll`, solo CSS), el hover
  de tarjetas, botones y enlaces de sección, y las cifras que se cuentan
  (`src/components/CountUp.tsx`).
- El botón principal (`src/components/ui/PrimaryButton.tsx`): con el cursor
  sube 2 px, gana una sombra magenta suave y una flecha decorativa
  (`aria-hidden`) entra desde la izquierda sin cambiar el ancho del botón.
  Con movimiento reducido la flecha no aparece: sin apartar el texto, no
  cabe.
- El botón secundario se rellena de izquierda a derecha con un
  pseudo-elemento en `bg-fg` (`scaleX`) y el texto pasa a `text-surface`: el
  mismo par invertido, 16,80:1 en los dos temas.
- Las palabras del `h1` de la portada: cada una en su `span` `inline-block`;
  la que está bajo el cursor sube 4 px y pasa a `text-fg-accent`. Sin
  animación al cargar, porque el `h1` es el LCP.
- El subrayado del menú principal (clase `navlink` en `globals.css`): se
  dibuja de izquierda a derecha y se queda fijo en la página actual.
- En pantallas táctiles, `motion-safe:active:scale-[0.97]` en los botones y
  en las tarjetas de servicio.
- La entrada de marca (`src/components/BrandIntro.tsx`): una capa a pantalla
  completa sobre la portada. Dura 2,3 s: el isotipo se dibuja, se descubren el
  nombre y el eslogan, todo se queda quieto un momento, el logo se desvanece y
  después el fondo, que deja ver la portada mientras entra la red.
  - La animación es solo CSS: sin JavaScript, la capa desaparece igual. Con
    movimiento reducido no hay entrada.
  - Sale al abrir o recargar la portada, no al volver a `/` navegando. Lo
    decide `src/components/FirstLoadOnly.tsx`, sin script en el `<head>` ni
    almacenamiento.
  - El titular está debajo, en el HTML y visible: es el LCP y nunca lleva
    `opacity: 0`. El Índice de velocidad sí sube, de 0,8 a 2,1 s en local,
    porque mide lo que se ve: es un costo aceptado.
  - Para medirla en local, Lighthouse necesita `--pause-after-fcp-ms=4000
    --pause-after-load-ms=4000`. Sin eso termina a los 1,3 s, con el logo aún
    en pantalla, y el Índice de velocidad sale mejor de lo que es.

Reglas:

- **`prefers-reduced-motion: reduce` siempre manda**: sin movimiento y con todo
  el contenido visible.
- **Nada se oculta sin red**: si el navegador no soporta la animación o el
  JavaScript no carga, la página se ve completa.
- **Sin librerías de animación** (GSAP, Framer Motion, Three.js, Spline).
  Primero CSS; JavaScript propio solo donde CSS no llega.
- **Solo se mueve con `transform` y `opacity`** (y lo que se dibuja en un
  canvas, y el trazo del isotipo de la entrada de marca, un SVG pequeño que
  solo se repinta). Las transiciones de hover pueden además cambiar color, borde y
  sombra, que solo repintan y no mueven nada. Nunca se anima algo que cambie
  el tamaño o la posición en el diseño: el CLS se queda en 0.
- **`hover:` solo donde hay cursor.** Tailwind v4 ya envuelve `hover:` en
  `@media (hover: hover)`; en CSS propio hay que hacerlo a mano, o el estado
  se queda pegado tras un toque. En pantallas táctiles, el gesto es `active:`.
- **Un efecto de hover promete que se puede pulsar.** Solo lo llevan enlaces y
  botones (los pilares y el testimonio no), con la excepción decorativa de las
  palabras del `h1`.
- **Los colores salen de los tokens semánticos**, para que el movimiento
  funcione en los dos temas sin tocarlo.
- **Un efecto nuevo se mide antes de entrar**: la portada no baja de 97 en
  Lighthouse móvil ni cruza los 14.600 bytes.

## Qué NO hacer

- **Nunca texto de relleno tipo *lorem ipsum*.** Si falta contenido real, escribe
  un marcador evidente: `[PENDIENTE: resumen del caso TAELCO]`.
- **No instalar dependencias sin preguntar.** Cada paquete es código ajeno que
  habrá que mantener. Si crees que hace falta uno, propónlo y explica qué
  problema resuelve y por qué no se puede resolver con poco código propio.
- **Nunca claves ni tokens en el código.** Van en `.env.local`, que Git ignora.
  Recuerda que las variables con prefijo `NEXT_PUBLIC_` acaban visibles para
  cualquier visitante.
- No añadir degradados de color que no estén en el sistema visual. Las
  máscaras (`mask-image`) no cuentan: no pintan color, deciden qué se ve.
- No añadir movimiento fuera de lo que permite la sección «Movimiento».
- No tocar `docs/` salvo petición explícita: es material de estudio del autor.
- No reformatear archivos enteros al hacer un cambio pequeño; el diff debe
  mostrar solo lo que cambió.

## Tono de los textos

Concreto, técnico sin ser opaco, y honesto sobre el tamaño de la agencia. La
cercanía es una ventaja competitiva frente a agencias grandes: no hay que
disimularla inflando el lenguaje.

| Sí | No |
|---|---|
| «Tu web carga en 1.4 s. La de tu competencia, en 6.» | «Optimizamos la experiencia de usuario.» |
| «Construido en Next.js con hosting en Vercel.» | «Usamos tecnología de última generación.» |
| «Te escribo yo, no un bot.» | «Nuestro equipo de account management.» |
| «Con este presupuesto llegamos hasta aquí.» | «Resultados garantizados.» |

Evita: «soluciones digitales», «alto impacto», «aliado estratégico», «sinergia»,
«llevamos tu negocio al siguiente nivel». Son frases que cualquier competidor
podría firmar.

## Cómo trabajar con el autor

- Explica **por qué** haces algo, no solo qué haces. El proyecto es también
  material de estudio.
- Cambios pequeños y revisables antes que entregas grandes.
- Si una decisión tiene alternativas razonables, nómbralas y recomienda una con
  su motivo, en lugar de elegir en silencio.

## Flujo de Git y pull requests

- **Cada sprint o cambio va en su rama**, con prefijo `feat/`, `fix/`,
  `docs/` o `chore/`, creada desde `main` actualizado (`git switch main &&
  git pull` antes de `git switch -c`).
- **Al terminar y verificar:** push de la rama y `gh pr create --base main`.
  La descripción dice qué cambió, cómo se verificó y qué casillas le tocan al
  autor. Se devuelve la URL del PR.
- **Nunca fusionar sin la orden explícita del autor en el chat.** Fusionar
  en `main` despliega a producción (hoy en Netlify).
- **Cuando el autor diga que fusiones:**
  1. `gh pr view <número> --json body`: si queda alguna casilla `- [ ]`,
     avisar al autor de cuál es y esperar su confirmación antes de seguir.
     La orden de fusionar no basta: una casilla abierta es una comprobación
     que nadie ha hecho
  2. `gh pr checks <número>`: el despliegue de prueba de Netlify tiene que
     estar en verde. El de Vercel fallará mientras siga pausado, y no cuenta
  3. `gh pr merge <número> --merge --delete-branch`
  4. `git switch main && git pull`

  Con merge commit, no squash: los commits pequeños son material de estudio,
  igual que en los PR #1 a #15.
- **Prohibido el push directo o forzado a `main`**, y prohibido `--admin`
  para saltarse las comprobaciones.

### Despliegue temporal en Netlify

Vercel está pausado desde diciembre de 2026 y el sitio se sirve desde Netlify,
en el plan gratuito. Mientras dure:

- **La comprobación que cuenta antes de fusionar es la de Netlify.** La de
  Vercel saldrá en rojo en todos los PR.
- **Cada fusión en `main` gasta 15 de los 300 créditos mensuales.** Por eso los
  cambios pequeños se reúnen en un solo PR en lugar de fusionarse uno a uno.
- **Al volver a Vercel** hay que deshacer tres arreglos: el mínimo inferior de
  5rem en `WhatsAppButton.tsx` (por el sello de Netlify); la cabecera
  `x-nf-client-connection-ip` en `src/app/contacto/actions.ts`, que fuera de
  Netlify se puede falsificar; y el proveedor de alojamiento en
  `src/content/privacidad.ts`, con fechas nuevas. Y borrar esta sección.

# Fase 1 · Repaso completo y método de estudio

**Escrito:** 7 de octubre de 2026
**Para:** cerrar la fase 1 con el aprendizaje consolidado, no solo con el código
desplegado

Este documento tiene cinco partes y no se lee de una sentada:

1. **Diagnóstico de tu apunte** del 3 de octubre — qué funcionó y qué se quedó
   a medias
2. **Cómo tomar los apuntes** — el método, corregido con lo que vi en el tuyo
3. **Repaso de la fase 1** — todo lo que se construyó, se decidió y se aprendió
4. **Autoevaluación** — las preguntas que dicen si la fase está cerrada de verdad
5. **Material externo** — libros, cursos y sitios para seguir por tu cuenta

---
---

# Parte 1 · Diagnóstico de tu apunte

Tu único apunte de esta fase es
`apuntes/2026-10-03-sistema-de-diseno-y-contraste.md`. Cubre los sprints 1.1 a
1.3 y se quedó ahí. Desde entonces hiciste seis sprints más sin anotar nada.

Esto no es un reproche: es el diagnóstico más útil del documento, porque el
patrón que se ve ahí te va a volver a pasar si no lo nombramos.

## Lo que está bien hecho

**Tu explicación de los tokens de diseño es excelente.** Esta parte:

> «un token es un nombre que se le asigna a un valor que explica para qué
> funciona (…) en lugar de eso creo un token así: `--color-brand-cyan: #00B7D0`»

y luego el ejemplo completo del antes y el después en CSS. Eso **no está
copiado de ningún informe**: está reconstruido con tus palabras y con un ejemplo
que inventaste tú. Es exactamente lo que produce aprendizaje.

**Tu explicación de `@theme` también.** Cuando escribes que Tailwind «reconoce
que es un color por el prefijo `--color-`» y de ahí genera `bg-brand-cyan`,
`text-brand-cyan` y `border-brand-cyan`, estás explicando el **mecanismo**, no
el resultado. Esa diferencia es la que separa saber usar algo de entenderlo.

**La tabla de Servidor/Cliente** la copiaste del informe, y está bien que lo
hicieras — pero el párrafo que viene después («la frontera va en MainNav porque
es la pieza más pequeña que de verdad necesita el navegador») es tuyo, y es la
parte que vale.

## Lo que se quedó a medias

| Sección | Estado | Qué significa |
|---|---|---|
| 4 · Errores que aparecieron | **Vacía** | El bloque de código está en blanco |
| 6 · Lo que todavía no entiendo | **Vacía** | Dos casillas sin texto |
| 7 · Decisiones tomadas | **Vacía** | La tabla sin filas |
| 8 · Para mi yo del futuro | **Vacía** | Ni una línea |

Y en la cabecera: **`Fecha: 2026-03-10`**. El archivo se llama `2026-10-03` pero
dentro dice marzo. Es un despiste menor, pero en un diario cuya única función es
ordenar el tiempo, la fecha equivocada es el peor campo donde equivocarse.

## Qué revelan esos huecos

Esto es lo importante, así que te lo digo sin rodeos.

**La sección 4 vacía es falsa.** Ese mismo día tuviste el error
`Another next dev server is already running` y estuvimos un buen rato
diagnosticándolo con `lsof` y `ps`. Está documentado en `errores-comunes.md`
porque lo escribí yo. Pero en tu apunte no está, y tu apunte es el único sitio
donde quedaría registrado **cómo lo viviste tú**: que mataste el proceso 4288 y
el error siguió, que no entendías por qué el puerto seguía ocupado.

Dentro de seis meses, cuando te vuelva a pasar, el catálogo te dirá la solución.
Tu apunte te habría dicho **por dónde te perdiste la primera vez**, que es lo
que te hace detectarlo rápido.

**La sección 6 vacía es la más cara.** Dice la plantilla: *«Un apunte con esta
sección vacía casi siempre significa que no profundizaste.»* Y en tu caso no es
que no profundizaras — es que el sprint 1.2 salió sin tropiezos, y cuando todo
sale bien da la sensación de que no quedan preguntas. Es una sensación falsa.
Ese día podrías haber escrito, perfectamente:

- ¿Por qué `@theme` y no `:root` a secas? ¿Qué gana Tailwind con eso?
- ¿Qué pasa exactamente en el navegador entre que carga la fuente de respaldo y
  llega Poppins?
- Si `globals.css` se importa en `layout.tsx`, ¿por qué se llama «global» y no
  «estilos del layout»?

Ninguna de las tres era obvia. Pero no te las planteaste porque nada falló.

**La sección 7 vacía se perdió decisiones reales.** Ese día decidiste **no hacer
modo oscuro en la fase 1 y evaluarlo en la 2**. Lo mencionaste de pasada en la
sección 2, pero no está en la tabla de decisiones con su alternativa y su
motivo. Dentro de seis meses vas a mirar el sitio y pensar «¿por qué no tiene
modo oscuro?», y la respuesta va a estar perdida.

## El patrón de fondo

Tu apunte se detuvo justo cuando el proyecto se aceleró. Dejamos de ir sprint a
sprint y pasamos a delegar en Claude Code, y a partir de ahí los sprints
empezaron a producir mucho más código por sesión.

**Esa es precisamente la razón por la que había que seguir anotando, no la razón
para dejar de hacerlo.** Cuanto más código produce otro, más necesario es que tú
escribas con tus palabras qué hace ese código. Si no, lo que crece es el
repositorio, no tú.

---
---

# Parte 2 · Cómo tomar los apuntes

El método está en `docs/README.md` y sigue siendo válido. Lo que viene aquí son
las correcciones concretas que salen de leer tu apunte real.

## Regla 1 · El apunte se escribe en tres momentos, no en uno

El error más común es sentarse al final y rellenar todo de memoria. No funciona,
porque lo que más valor tiene —la hipótesis y el error literal— solo existe en
el momento.

| Cuándo | Qué secciones | Cuánto tarda |
|---|---|---|
| **Antes de empezar** | 1 · Qué iba a hacer y qué esperaba | 2 minutos |
| **Durante, cuando pasa algo** | 2 · Qué hice · 4 · Errores | 30 segundos cada vez |
| **Al terminar** | 3, 5, 6, 7, 8 | 15 minutos |

La sección 1 escrita **antes** es lo que convierte la sesión en un experimento.
Escrita después es una redacción, y una redacción nunca te contradice.

## Regla 2 · El error se copia, no se cuenta

Cuando aparezca un error, para y pégalo **literal y completo** en la sección 4.
Sin resumir, sin traducir, con el número de línea y la ruta del archivo.

Hay dos razones:

1. **Es texto buscable.** Dentro de seis meses buscas `EADDRINUSE` en tu carpeta
   de apuntes y encuentras el día que lo resolviste.
2. **Los mensajes de error son un idioma.** Solo se aprende leyendo muchos, y si
   los resumes dejas de leerlos.

Y el campo que casi nadie llena, que es el más valioso: **«Cómo lo detectaría
más rápido la próxima vez»**. Ahí es donde el error se convierte en
conocimiento. Ejemplo real de tu propia fase:

> Error: la página mostraba 96 en accesibilidad, pero el código estaba bien.
> Cómo lo detectaría más rápido: antes de creerme cualquier medición, comprobar
> desde cuándo lleva vivo el servidor que me está respondiendo.

## Regla 3 · La sección 5 se escribe con el informe cerrado

Esta es la regla que separa aprender de sentir que aprendiste.

Lee el informe las veces que haga falta. Después **cierra el archivo**, abre el
apunte y escribe lo que entendiste. Si te trabas, no mires: anota dónde te
trabaste, vuelve al informe a resolver **ese punto concreto**, cierra y sigue.

Se llama *recuperación activa*. Releer produce la sensación de dominio; recuperar
desde la memoria produce el dominio.

Tu explicación de los tokens, la que elogié arriba, se nota que la escribiste
así. Se nota porque inventaste un ejemplo propio. **Ese es el indicador: si
puedes inventar un ejemplo que no estaba en el informe, lo entendiste.**

## Regla 4 · La sección 6 nunca va vacía

Si no se te ocurre nada, no es que lo sepas todo: es que no estás haciendo las
preguntas de segundo nivel. Tres que siempre producen algo:

- **¿Por qué así y no de la otra forma?** ¿Por qué `@theme` y no `:root`?
- **¿Qué pasa por debajo?** ¿Qué hace exactamente Next.js cuando ve
  `opengraph-image.png` en `src/app/`?
- **¿Dónde se rompería esto?** ¿Qué pasaría si dos páginas definieran el mismo
  slug en `generateStaticParams`?

Esa lista es la agenda de la siguiente sesión. Un apunte que termina con tres
preguntas vale más que uno que termina con tres párrafos de conclusiones.

## Regla 5 · Un apunte por sesión, y no se reescriben

Si dentro de un mes entiendes mejor los Server Components, **no vuelvas a editar
el apunte del 3 de octubre**. Escríbelo en el apunte nuevo, y si quieres, enlaza:
«esto corrige lo que escribí el 2026-10-03».

El diario conserva la trayectoria. Ver cómo evolucionó tu comprensión vale más
que tener cada archivo «correcto», porque lo primero es evidencia de que
aprendiste y lo segundo solo es evidencia de que editaste.

## Regla 6 · Cuando delegas en Claude Code, el apunte cambia de forma

Esto no estaba en el método original y ahora hace falta, porque es como trabajas
desde el sprint 1.4.

Cuando otro escribe el código, tu apunte deja de ser «qué escribí» y pasa a ser
**«qué leí y qué entendí de lo que leyó la máquina»**. La sección 2 se convierte
en:

```markdown
## 2. Qué hice

Prompt que di: [resumen en una línea]

Archivos que revisé, y qué hace cada uno con mis palabras:
- src/content/casos.ts — …
- src/app/casos/[slug]/page.tsx — …

Lo que cuestioné del resultado:
- …
```

Y añade una sección propia que la plantilla no tiene:

```markdown
## 9. Qué no habría escrito yo así

> Una decisión del código generado que no entiendes o que harías distinto.
> Si no encuentras ninguna, no lo leíste con suficiente atención.
```

Esa sección es tu defensa contra el mayor riesgo de trabajar así: **que el
repositorio crezca más rápido que tú**.

---
---

# Parte 3 · Repaso de la fase 1

Esto es el material para leer y analizar. Está organizado por sprint, con lo que
se construyó, el concepto que había detrás y la decisión que se tomó.

## Lo que había al empezar y lo que hay ahora

| | 2 de octubre | 7 de octubre |
|---|---|---|
| Dominio | Ninguno. `innovawebb.com` libre desde 2025 | Comprado, en producción con HTTPS |
| Sitio | Plantilla por defecto de Next.js | 8 páginas públicas con contenido real |
| Identidad visual | Un logo | Sistema completo con contraste verificado |
| Casos publicados | 0 | 2 (CONTA y TAELCO) + 1 producto propio |
| Formulario | No existía | Funcionando, con validación, límite y aviso legal |
| Rendimiento | Sin medir | 97 mínimo en las 8 páginas |
| SEO técnico | Nada | Sitemap, robots, metadatos, Open Graph |
| Precios publicados | Ninguno | Cuatro servicios con rango e inversión |

## Los nueve sprints

### 1.1 · Entender el código que ya existe

**Qué se hizo:** leer `layout.tsx` y `page.tsx` generados por `create-next-app`
y arreglar el idioma (`lang="es"`) y los metadatos.

**El concepto:** en el App Router de Next.js, `layout.tsx` envuelve a todas las
páginas que hay por debajo de él en el árbol de carpetas. Se escribe una vez y
aplica a todo. `page.tsx` es el contenido propio de una ruta, y entra en el
layout por `{children}`.

**Para repasar:** `docs/fase-1-sitio.md`, sección «Anatomía de layout.tsx».

---

### 1.2 · Sistema de diseño

**Qué se hizo:** declarar colores y tipografías de marca una sola vez en
`src/app/globals.css` dentro de un bloque `@theme`, y cargar Poppins y Lato con
`next/font/google`.

**Los conceptos:**

- **Token de diseño.** Un nombre para un valor. `--color-brand-cyan` en vez de
  `#00B7D0` repetido por todo el código. Cambiar la marca pasa a ser cambiar una
  línea.
- **Tailwind v4 y `@theme`.** En v3 la configuración vivía en
  `tailwind.config.js`; en v4 vive en CSS. Tailwind lee el prefijo
  (`--color-`, `--font-`) y genera las utilidades solo: `bg-brand-cyan`,
  `text-brand-cyan`, `border-brand-cyan`.
- **`next/font` con `display: swap`.** Next descarga la fuente, la sirve desde
  tu propio dominio y muestra texto con la fuente de respaldo mientras llega. Sin
  esto hay un parpadeo o un hueco en blanco.

**La decisión:** sin modo oscuro en la fase 1. Alternativa descartada:
implementarlo ya. Motivo: duplica el trabajo de contraste de cada pantalla y no
aporta a un sitio que todavía no existía en producción. Se reevalúa en la fase 2.

**El error que importa:** mis propias reglas de contraste estaban mal **dos
veces**. Dije que el cian `#00B7D0` servía para texto grande (es 2,42:1, no sirve
para nada de texto) y que `#0091A6` servía para párrafos (3,75:1, tampoco). De
ahí salió `#007A8C` (5,05:1). Y después Claude Code encontró que el magenta
`#E8256B` daba 4,28:1 con blanco encima, por debajo del mínimo; se cambió a
`#D81B60` (4,95:1).

**La lección:** *la autoridad de quien lo dice no es evidencia. El contraste se
mide, no se percibe.* El blanco sobre cian parece perfectamente legible y no lo
es.

---

### 1.3 · Cabecera, pie y navegación

**Qué se hizo:** `SiteHeader`, `SiteFooter`, `MainNav` y una lista única de
enlaces en `src/lib/navigation.ts`.

**El concepto central de toda la fase: Server y Client Components.**

Todo es Server Component por defecto. El servidor lo renderiza y manda HTML; no
viaja JavaScript al navegador. Un componente solo pasa a cliente —con la
directiva `"use client"`— si necesita **estado, eventos del navegador, efectos o
APIs del navegador**.

Y la directiva va en **el componente más pequeño que la necesite**. En este
proyecto hay **tres** archivos con `"use client"`, y cada uno tiene su motivo:

| Archivo | Por qué necesita el cliente |
|---|---|
| `MainNav` | Estado del menú abierto o cerrado |
| `HeaderCta` | Interacción en la cabecera |
| `ContactForm` | Estado del formulario y validación en vivo |

<!-- Corregido el 17-10-2026. Durante toda la fase 1 se repitió que MainNav era
     el único, y era falso: lo detectó Claude Code en el sprint 2.2 al leer el
     código en vez de fiarse de la nota. Se conserva el error por escrito
     porque la lección vale más que la corrección. -->

El caso de `MainNav` sigue siendo el que mejor explica la regla, porque es el que
necesita saber si el menú está abierto. Si la directiva estuviera en
`SiteHeader`, viajarían al navegador también el logo y el botón, sin ganar nada.

Un Server Component puede contener a un Client Component. Lo contrario no.

**La fuente única:** `navigation.ts` se lee en tres sitios (menú de escritorio,
menú móvil y pie). Añadir un enlace es editar un archivo, no tres. Es el mismo
principio que los tokens de color, aplicado a otra cosa.

---

### 1.4 · Las páginas

**Qué se hizo:** portada, `/servicios`, `/proceso` y la ficha de FixTrack Pro.
Y la separación de contenido y presentación: los textos viven en
`src/content/*.ts` como datos tipados, y las páginas solo los pintan.

**Por qué importa esa separación:** cambiar un precio es editar un objeto, no
buscar dentro del JSX. Y `getStartingPrice` permite que la portada lea los
precios de `servicios.ts`, de forma que **no puedan desincronizarse**.

**La decisión comercial:** se investigó el mercado colombiano y los precios
estaban unas cinco veces por debajo de lo razonable. Se subieron. No es un tema
técnico, pero está documentado porque la decisión y su motivo valen.

---

### 1.5 · Formulario de contacto

El sprint con más conceptos nuevos de la fase.

**Los conceptos:**

- **Server Action.** Una función con `"use server"` que se ejecuta en el
  servidor pero se invoca desde el formulario. No hay que crear una ruta de API
  a mano.
- **Validar dos veces con un solo esquema.** El mismo esquema de Zod valida en
  el navegador (respuesta inmediata al usuario) y en el servidor (seguridad
  real). La validación del cliente es comodidad; la del servidor es la que
  cuenta, porque cualquiera puede saltarse la primera.
- **Los secretos.** Las claves van en `.env.local`, que Git ignora. **Todo lo
  que lleva el prefijo `NEXT_PUBLIC_` acaba visible para cualquier visitante** —
  es la regla que más gente aprende tarde y mal.
- **Amplificación de correo.** Claude Code detectó que un formulario que envía
  correo sin límite es un arma: alguien automatiza envíos y usa tu dominio para
  inundar una bandeja ajena. De ahí salió el límite por IP y por destino, y el
  tope de 40 correos al día.
- **La Ley 1581 de 2012.** Habeas data colombiano. El formulario necesita
  casilla de autorización sin marcar por defecto, y la política debe declarar la
  transferencia internacional de datos, porque Resend y Vercel están fuera de
  Colombia.

**Pendiente real:** la política de privacidad la redacté yo y **no soy abogado**.
Conviene que la revise uno antes de la fase 4, cuando haya datos de clientes en
base de datos.

---

### 1.6 · Despliegue

**Qué se hizo:** proyecto en Vercel, variables de entorno, dominio conectado,
DNS configurado en Porkbun.

**Los conceptos:**

- **DNS.** Un registro `A` apunta un dominio a una IP; un `CNAME` lo apunta a
  otro nombre. En Porkbun el campo «Host» lleva **solo el subdominio**, no el
  dominio completo — ahí es donde casi todo el mundo se equivoca.
- **Apex y www.** Se eligió `innovawebb.com` como canónica y `www` redirige
  con un 308, corrigiendo el comportamiento por defecto de Vercel, que prefiere
  `www`.
- **Verificación de dominio por DNS.** Resend pide registros TXT para
  comprobar que controlas el dominio antes de dejarte enviar en su nombre. Es el
  mismo mecanismo que hoy le ofreciste a Vercel como prueba de identidad.

---

### 1.7 · Rendimiento e imágenes

**Qué se hizo:** optimización de imágenes y primeras mediciones de Lighthouse.

**El concepto:** formato según el contenido. **JPG para fotografías, PNG o SVG
para interfaces y gráficos.** Los números de esta fase:

| Imagen | Antes | Después |
|---|---|---|
| `hero.png` → `hero.jpg` | 3.518 KB | 340 KB |
| Mockups de CONTA | 5.454 KB | 627 KB |
| Capturas de TAELCO | 13.200 KB | 1.290 KB |

**La regla de oro:** Lighthouse se mide **siempre contra un build de producción**
(`pnpm build && pnpm start`), nunca contra `pnpm dev`. El servidor de desarrollo
no minifica ni optimiza: medirlo es medir otra cosa.

---

### 1.8 · Sitemap, robots y medición rigurosa

El sprint que más enseñó, y no por lo que construyó.

**Qué se construyó:** `sitemap.ts` y `robots.ts`, generados desde los datos —
las fichas de casos salen de `caseStudies`, así que un caso nuevo aparece en el
sitemap sin tocar código.

**Tres decisiones finas que merecen que las entiendas:**

1. **El sitemap no reutiliza el menú.** Una página puede ser pública sin estar
   en el menú (`/privacidad`). Reutilizar `mainNavLinks` habría sido más
   «elegante» y habría dejado fuera una página pública.
2. **Sin `lastModified`.** Con `new Date()`, cada despliegue diría que todo
   cambió, y Google aprende a ignorar un `lastmod` que no es fiable.
3. **`robots.txt` no bloquea `/estilos` ni `/nosotros`.** Si bloqueas una página
   ahí, el rastreador no puede entrar — y por tanto **nunca ve el `noindex`**.
   Para que una página no se indexe hay que dejar entrar al robot a que lea el
   cartel.

**Lo que de verdad enseñó el sprint:**

- **Se medía contra un servidor fantasma.** El comando de reinicio buscaba
  `next start`, pero el proceso se llama `next-server`, así que nunca moría.
  Todas las mediciones anteriores eran inválidas. **Es la segunda vez que este
  error exacto muerde el proyecto.**
- **Una sola pasada de Lighthouse no sirve.** La misma página sin cambios
  alternaba entre 2,11 y 2,61 s. Por eso cada cifra es la mediana de cinco.
- **Las dos optimizaciones probadas se descartaron porque empeoraban.**
  `fetchPriority` y `experimental.inlineCss`. Abandonar una idea propia ya
  implementada, porque los datos dicen que no, es la parte difícil del oficio.
- **El LCP no lo limitan las imágenes sino el JavaScript.** Bloquear JS bajaba
  el LCP casi un segundo; bloquear imágenes y fuentes no lo movía.
- **Mi criterio de «menos de 2 s» estaba mal puesto.** Me lo inventé antes de
  medir nada, y es más estricto que el estándar de Google (2,5 s). Se revisó
  **porque no se apoyaba en nada**, no porque no se cumpliera.

**La lección transversal:** *una medición contra un proceso que no sabes cuándo
arrancó no es una medición.*

---

### 1.9 · Open Graph y cierre

**Qué se hizo:** `metadataBase`, metadatos de Open Graph y Twitter, la imagen de
vista previa, y la confirmación de las cifras en producción.

**El concepto:** `opengraph-image.png` colocado en `src/app/` **no se registra en
ninguna parte**. Next.js lo detecta por el nombre y genera las etiquetas solo.
Es el mismo patrón que `layout.tsx`, `page.tsx`, `icon.svg`, `sitemap.ts` y
`robots.ts`.

> **En Next.js no se registra nada: se nombra correctamente.**
> Si tuvieras que quedarte con una sola frase del App Router, sería esta.

---

## Los errores de la fase y lo que enseñó cada uno

| Error | Lección |
|---|---|
| `Another next dev server is already running` | Un proceso puede sobrevivir a la ventana que lo lanzó |
| Node 25 no soportado por Vercel | «La última versión» y «la versión que me sirve» no son lo mismo |
| `node -v` seguía dando 25 tras instalar fnm | La configuración del shell se lee **al abrir** la terminal |
| Aviso de hidratación en `layout.tsx:26` | React dice dónde **detectó** el problema, no dónde está la causa (era una extensión del navegador) |
| `.git/index.lock` | Dos procesos tocando el mismo repositorio se estorban |
| Mis reglas de contraste, mal dos veces | El contraste se mide; la percepción visual miente |
| `priority` obsoleta en Next 16 | Para una API que cambia, la documentación instalada manda sobre la memoria |
| Servidor zombi, dos veces | Verifica **contra qué** estás midiendo antes de creerte el número |

## Las decisiones que conviene que recuerdes

| Decisión | Alternativa descartada | Motivo |
|---|---|---|
| Sin modo oscuro en F1 | Implementarlo ya | Duplica el trabajo de contraste; se evalúa en F2 |
| Cian de marca nunca como texto sobre claro | Usarlo igual | 2,42:1, incumple WCAG AA |
| Rojo aparte para errores | Usar el magenta de acción | Si el botón de enviar y el error comparten color, no se distinguen |
| FixTrack Pro como producto propio, no como caso | Meterlo entre los casos de cliente | No fue un encargo; mezclarlo sería engañoso |
| Publicar el mínimo medido (97) | Publicar el mejor resultado | Un número verificable debe sobrevivir a que lo verifiquen |
| Rama y pull request para cambios públicos | Ir directo a `main` | Publicar una cifra equivocada se ve desde fuera |
| Umbral de LCP a 2,5 s | Mantener 2 s | El original era arbitrario; 2,5 s es el estándar de Google |
| Sin Vercel Speed Insights todavía | Instalarlo ya | 10 USD/mes por medir un tráfico que aún no existe |

---
---

# Parte 4 · Autoevaluación

Respóndelas **por escrito y sin mirar**. Si tienes que volver al informe para
alguna, esa parte no está cerrada todavía — y eso es información útil, no un
suspenso.

## Arquitectura

1. ¿Cuántos archivos del proyecto llevan `"use client"`, cuáles son, y por qué
   cada uno lo necesita? (Compruébalo en el código, no de memoria.) ¿Por qué
   está en ellos
   y no en su componente padre?
2. ¿Qué cuatro cosas obligan a que un componente sea de cliente?
3. ¿Puede un Client Component importar a un Server Component? ¿Y al revés?
4. Nombra cinco archivos de este proyecto cuyo **nombre** es su configuración.

## Sistema de diseño

5. ¿Qué es un token de diseño y qué problema resuelve que no resuelva escribir
   el HEX directamente?
6. ¿Por qué `#00B7D0` no puede usarse como color de texto sobre blanco, y cuál
   se usa en su lugar?
7. ¿Por qué el magenta no se usa para los mensajes de error?
8. Además del color, ¿qué debe llevar siempre un mensaje de error, y por qué?

## Datos y formularios

9. ¿Por qué el formulario valida dos veces? ¿Cuál de las dos validaciones es la
   que de verdad protege?
10. ¿Qué pasa si pones una clave de API en una variable con prefijo
    `NEXT_PUBLIC_`?
11. ¿Qué es la amplificación de correo y qué dos límites la frenan en este
    sitio?

## Rendimiento

12. ¿Por qué Lighthouse no se mide nunca contra `pnpm dev`?
13. En este sitio, ¿qué limita el LCP: las imágenes, las fuentes o el
    JavaScript? ¿Cómo se demostró?
14. ¿Por qué una sola pasada de Lighthouse no basta?
15. ¿Cuál es la diferencia entre datos de laboratorio y datos de campo, y cuál
    usa Google para Core Web Vitals?

## SEO técnico

16. ¿Por qué `robots.txt` **no** bloquea `/estilos` si no queremos que se
    indexe?
17. ¿Por qué el sitemap no se construye a partir del menú de navegación?
18. ¿Por qué el sitemap no lleva `lastModified`?

## Git y despliegue

19. ¿Qué publica un sitio: `git push`, fusionar el pull request, o `git pull`?
20. ¿Por qué `innovawebb.com` siguió funcionando aunque perdieras el acceso al
    panel de Vercel?

## Método

21. ¿Cuál es la señal de que entendiste un concepto de verdad, y no solo de que
    lo reconociste al leerlo?

---
---

# Parte 5 · Material externo

Está ordenado por **cuándo te va a servir**, no por importancia. Resiste la
tentación de empezarlos todos.

## Para ahora mismo (esta semana)

**Learn Git Branching** — `learngitbranching.js.org`
Gratis, en el navegador, interactivo. Hoy te confundiste con ramas, fusiones y
`git pull`, y este juego enseña exactamente eso de forma visual: ves el grafo de
commits moverse con cada comando. Dos horas aquí te ahorran meses de ir a ciegas.
**Es la recomendación más rentable de toda la lista para tu situación concreta.**

**El tutorial oficial de Next.js** — `nextjs.org/learn`
Gratis, del equipo que hace el framework. Construyes un panel completo con App
Router, Server Components y Server Actions. Cubre casi todo lo que hiciste en
esta fase, pero desde cero y con ejercicios.
⚠️ **Verifica que cualquier curso de Next.js que mires use App Router.** Mucho
material anterior a 2024 enseña Pages Router, que es el modelo antiguo y no se
parece a lo que tienes.

## Para la fase 2

**web.dev/learn** — Google
Gratis. Cursos de HTML, CSS, rendimiento, imágenes, diseño responsive, formularios
y accesibilidad, escritos con gente del equipo de Chrome. Es la referencia del
**estándar web por debajo del framework**, que es lo que te falta y lo que no
caduca cuando Next.js cambie de versión.
Empieza por `web.dev/learn/performance` y `web.dev/vitals`, que conectan directo
con lo que viviste en el sprint 1.8.

**MDN Web Docs** — `developer.mozilla.org`
No es un curso, es **la** referencia de HTML, CSS y JavaScript. Cuando no sepas
qué hace una etiqueta o una propiedad, se mira aquí, no en un blog.

**El blog de Josh W. Comeau** — `joshwcomeau.com`
Gratis, y de lo mejor escrito que hay para quien está aprendiendo. Explica con
diagramas interactivos que puedes romper a propósito. Sus artículos sobre
posicionamiento y flexbox en CSS valen más que muchos cursos de pago.

## Cursos de pago, si llega el momento

**CSS for JavaScript Developers** — Josh W. Comeau
Diez módulos, enfocado en construir el **modelo mental** de CSS en vez de
memorizar propiedades. Si alguna vez te has peleado con un `margin` que no hace
lo que esperas, es por esto.

**The Joy of React** — Josh W. Comeau
Actualizado para React 19 y Next.js 15 en 2024. Es el más cercano a tu stack.
Comprueba la versión antes de comprarlo, porque tú estás en Next 16.

> Consejo sobre cursos de pago: **no compres ninguno hasta acabar los gratuitos
> de arriba.** Comprar un curso produce una sensación de progreso que no es
> progreso. Y los rankings de «mejores cursos 2026» que vas a encontrar
> buscando suelen estar escritos por las propias plataformas que los venden.

## Libros

**Refactoring UI** — Adam Wathan y Steve Schoger
De los creadores de Tailwind. Diseño visual explicado para programadores, con
reglas concretas: jerarquía con peso en vez de tamaño, espaciado, sombras,
color. Es el libro que más directamente mejora el aspecto de lo que construyes.

**Don't Make Me Think** — Steve Krug
Usabilidad. Corto, viejo y sigue vigente. Te cambia cómo miras tu propia página
de contacto.

**The Pragmatic Programmer** — Hunt y Thomas
Oficio, no tecnología. Sobre decisiones, deuda técnica y cómo no construir cosas
que te atrapen. Se lee a sorbos.

**Pro Git** — Chacon y Straub — gratis en `git-scm.com/book`
La referencia de Git. No se lee entero: se consulta. Los capítulos 2 y 3
(fundamentos y ramas) son los que necesitas.

**Eloquent JavaScript** — Marijn Haverbeke — gratis en `eloquentjavascript.net`
Si notas que el JavaScript te limita más que el framework, este es el camino.

## Accesibilidad

**WebAIM** — `webaim.org`
Su comprobador de contraste es el que debiste usar cuando yo te di mal los
números. Guárdalo en marcadores: `webaim.org/resources/contrastchecker`

**The A11Y Project** — `a11yproject.com`
Listas de comprobación prácticas, sin jerga.

## Cómo consumir todo esto sin perder el tiempo

1. **Uno a la vez.** Tener cinco cursos empezados es tener cero cursos.
2. **Con el proyecto delante.** Después de cada módulo, aplica algo a
   InnovaWebb. Lo que no se aplica, se olvida.
3. **Con apunte.** Lo que leas también va al diario, en la misma plantilla. Un
   curso sin apunte es entretenimiento.
4. **Los tutoriales en vídeo, con cuidado.** Dan la ilusión de competencia: ves
   a alguien resolver algo, sigues los pasos, funciona, y el cerebro registra
   «sé hacer esto». Pero aprendiste a copiarlo, no a resolverlo. Úsalos para
   ver **cómo piensa** alguien con experiencia, no para seguir pasos.

---
---

# Lo primero que deberías hacer con este documento

No leerlo entero hoy.

1. **Escribe el apunte que falta.** Una sesión nueva,
   `apuntes/2026-10-07-cierre-fase-1.md`, con la Parte 3 de aquí como material.
   Con el documento **cerrado** mientras escribes la sección 5.
2. **Responde la autoevaluación por escrito.** Las que no puedas, van a la
   sección 6 del apunte.
3. **Dedica dos horas a Learn Git Branching.** Es lo que más te va a devolver a
   corto plazo.

Y la frase que resume la fase, por si solo te quedas con una:

> **Medir es más difícil que optimizar, y casi siempre es lo que faltaba.**

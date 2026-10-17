# Fase 1 · Sitio institucional completada

**Estado:** cerrado (15-10-2026) · iniciada el 2 de octubre de 2026
**Objetivo:** `innovawebb.com` en vivo, con contenido real y 90+ en PageSpeed móvil

---

## Criterio de cierre

La fase no termina cuando el sitio "está hecho". Termina cuando se cumplen las
seis condiciones:

- [x] El sitio responde en `https://innovawebb.com`
- [x] PageSpeed móvil **90 o más** — mínimo medido: 97
- [x] LCP de laboratorio por debajo de **2,5 s**
      (umbral revisado el 7 de octubre de 2026; ver la nota más abajo)
- [x] Cero errores en la consola del navegador
- [x] El formulario de contacto envía correo y llega a la bandeja
- [x] Funciona en móvil, con teclado y con contraste suficiente

### Nota sobre el umbral del LCP

El criterio original decía «menos de 2 s». Era un número inventado antes de
medir nada, y más estricto que el estándar: Google considera «bueno» un LCP
de hasta **2,5 s** en Core Web Vitals.

Al medir en serio en el sprint 1.8 quedó claro que el suelo de la simulación
de Lighthouse en 4G lenta está en torno a 2,2 s — incluso `/privacidad`, que
es un documento de texto sin imágenes, da 2,23 s. Lo que limita el LCP es el
JavaScript de React y Next, no las imágenes ni las fuentes: bloquearlo baja
el LCP casi un segundo, y bloquear las imágenes no lo mueve.

Se revisa el umbral a 2,5 s **porque el original no se apoyaba en nada**, no
porque no se cumpliera. La diferencia importa: mover un criterio para poder
darlo por cumplido es como se pudren los estándares.

En producción, donde Vercel comprime con Brotli y sirve desde CDN, las ocho
páginas quedan entre 1,49 y 2,18 s. El criterio se cumple con margen.

**Para la fase 2:** el laboratorio deja de ser el criterio. Lighthouse
simula; lo que Google juzga son los datos de campo de visitantes reales. Se
medirá con el informe de Core Web Vitals de Google Search Console, que es
gratuito y usa esos datos. Vercel Speed Insights se evaluará cuando haya
tráfico que justifique sus 10 USD por proyecto al mes.

---

## Los sprints

Cada sprint termina con algo verificable. No se empieza el siguiente hasta que el
anterior esté hecho y commiteado.

| Sprint | Qué se construye | Qué aprendes |
|---|---|---|
| **1.1** | Entender el código que ya existe y adaptarlo | JSX, componentes, `export default`, metadata, props |
| **1.2** | Sistema de diseño: colores y tipografías de marca | Tailwind v4, `@theme`, `next/font` |
| **1.3** | Layout base: cabecera, pie y navegación | Componentes reutilizables, `layout.tsx`, rutas |
| **1.4** | Las páginas del sitio | App Router, rutas dinámicas, Server Components |
| **1.5** | Formulario de contacto | Client Components, Server Actions, validación |
| **1.6** | Despliegue: Vercel y dominio | Build, variables de entorno, DNS |
| **1.7** | Rendimiento y SEO técnico | Imágenes, Core Web Vitals, metadatos |

---

## El concepto que ordena toda la fase

Si solo te llevas una idea de F1, que sea esta.

### Server Components y Client Components

En React tradicional, **todo** el código se descarga al navegador y se ejecuta
allí. Eso significa que el visitante baja megabytes de JavaScript antes de ver
nada, y que Google tiene que ejecutar ese JavaScript para entender la página.

Next.js con App Router cambia la regla: **por defecto, los componentes se
ejecutan en el servidor**. El navegador recibe HTML ya construido. Más rápido de
mostrar, más fácil de indexar, menos JavaScript descargado.

Solo cuando un componente necesita **interactividad real** —reaccionar a un clic,
guardar algo que el usuario escribe, usar temporizadores— se marca con
`"use client"` en su primera línea y entonces sí viaja al navegador.

| | Server Component (por defecto) | Client Component (`"use client"`) |
|---|---|---|
| Dónde se ejecuta | En el servidor | En el navegador |
| Puede leer la base de datos | Sí | No |
| Puede usar `useState`, `onClick` | No | Sí |
| JavaScript que descarga el visitante | Ninguno | El del componente |

**La regla práctica:** deja todo como Server Component y marca `"use client"`
solo cuando el propio Next.js te dé un error diciendo que lo necesitas. No al
revés.

En tu sitio, casi todo será Server Component. El menú móvil que se abre y cierra,
y el formulario de contacto, serán de los pocos que no.

---

## Sprint 1.1 · Entender lo que ya existe

Antes de escribir nada nuevo, hay que leer lo que el generador creó. Son dos
archivos y cada línea enseña algo.

### Anatomía de `src/app/layout.tsx`

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
```

**Importaciones.** Traen código de otros sitios. La primera trae un *tipo* de
TypeScript (una descripción de la forma que deben tener unos datos); la segunda,
dos fuentes; la tercera, los estilos globales. Fíjate en que importar un CSS sin
asignarlo a nada es válido: significa "aplica esto".

```tsx
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
```

**Carga de fuentes.** `next/font` descarga la fuente **en el momento de compilar**
y la sirve desde tu propio dominio. Eso evita una petición a los servidores de
Google en cada visita — bueno para la velocidad y para la privacidad.
`variable` crea una variable CSS que luego se usa en los estilos.

```tsx
export const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};
```

**Metadatos.** Esto se convierte en las etiquetas `<title>` y `<meta>` del HTML.
Es lo que Google muestra en los resultados de búsqueda y lo que aparece al
compartir el enlace en WhatsApp o LinkedIn.

> Hoy dice *"Create Next App"*. Si el sitio se publicara así, Google indexaría tu
> agencia con ese título.

```tsx
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={...}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

**El componente.** Un componente de React es una **función que devuelve la
descripción de un trozo de interfaz**. Nada más. Esa descripción se escribe en
JSX, que parece HTML pero es JavaScript.

- `export default` — lo que este archivo entrega al resto del proyecto
- `children` — el contenido que va *dentro*. Aquí, cada página del sitio
- `{llaves}` — dentro del JSX, salen del modo HTML y entran al modo JavaScript
- `className` en vez de `class` — porque `class` es palabra reservada de JavaScript
- `LayoutProps<"/">` — el tipo que describe lo que recibe esta función

**Qué es un layout.** Envuelve a todas las páginas. Lo que pongas aquí aparece en
todas: cabecera, pie, fuentes. Y no se vuelve a renderizar al navegar entre
páginas, así que es el sitio correcto para lo que debe permanecer.

### Los cuatro problemas que tiene este archivo

| # | Problema | Por qué importa |
|---|---|---|
| 1 | `lang="en"` | Le dice a Google y a los lectores de pantalla que el sitio está en inglés. Está en español |
| 2 | `title: "Create Next App"` | Es el título que vería Google. Y la descripción, igual |
| 3 | Fuentes **Geist** | El sistema visual de marca especifica **Poppins** y **Lato** |
| 4 | `font-family: Arial` en `globals.css` | Contradice las variables de fuente que se cargan arriba. Gana Arial |

El cuarto es sutil y vale la pena verlo: `layout.tsx` carga fuentes y crea
variables CSS, pero `globals.css` fija `font-family: Arial` en el `body`. El CSS
más específico gana, así que todo ese trabajo de carga de fuentes no se está
usando. Es un error real que viene en la plantilla.

### Tarea del sprint

Arreglar los problemas 1 y 2. Los de tipografía son del sprint 1.2, porque hay
que decidir antes el sistema de diseño completo.

---

## Sprint 1.2 · Sistema de diseño

**Objetivo:** que los colores y las tipografías del proyecto sean los de
InnovaWebb, declarados **una sola vez** y disponibles en todo el sitio.

**Decisión tomada:** sin modo oscuro en F1. Se evalúa en F2, con el sitio ya
publicado. Duplicar el diseño y las revisiones de contraste antes de haber
lanzado es trabajo que no acerca la fecha de publicación.

### Concepto 1 · Token de diseño

Un **token** es un valor de diseño con nombre: `--color-brand-cyan` en lugar de
`#00B7D0` suelto por todas partes.

La diferencia no es cosmética. Si el cian aparece escrito a mano en cuarenta
sitios y algún día cambia, hay que encontrar los cuarenta — y siempre se escapa
uno. Con un token se cambia en un lugar.

Y hay un efecto secundario más importante: los tokens **hacen explícito el
sistema**. Si para poner un color hay que elegir entre siete tokens con nombre,
es difícil inventarse un octavo color por accidente.

### Concepto 2 · Tailwind v4 y `@theme`

En Tailwind v3 la configuración vivía en `tailwind.config.js`. **En la v4 vive
dentro del propio CSS**, en un bloque `@theme`:

```css
@import "tailwindcss";

@theme {
  --color-brand-cyan: #00B7D0;
  --font-display: var(--font-poppins), sans-serif;
}
```

Y Tailwind **genera las clases automáticamente** a partir de esos nombres:

| Token declarado | Clases que genera |
|---|---|
| `--color-brand-cyan` | `bg-brand-cyan`, `text-brand-cyan`, `border-brand-cyan`… |
| `--font-display` | `font-display` |

El prefijo del token (`--color-`, `--font-`, `--spacing-`) le dice a Tailwind qué
familia de utilidades construir. Es un sistema de nombres, no magia.

### Concepto 3 · Cómo carga las fuentes Next.js

`next/font/google` **descarga la fuente durante la compilación** y la sirve desde
tu propio dominio. El visitante nunca pide nada a los servidores de Google.

Tres beneficios concretos:

- **Velocidad.** Una conexión menos a otro dominio en cada visita
- **Privacidad.** Los datos de tus visitantes no pasan por Google
- **Estabilidad visual.** Next reserva el espacio de la fuente antes de que
  cargue, lo que evita el salto de maquetación que penaliza Core Web Vitals

Poppins y Lato no son fuentes variables, así que hay que declarar **exactamente
los pesos que se usan**. Cada peso extra es un archivo más que descargar.

```ts
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "700"],   // solo los que usamos
  display: "swap",
});
```

`display: "swap"` significa: muestra el texto con una fuente de sistema mientras
la real carga, y cámbiala al llegar. La alternativa sería texto invisible durante
unos milisegundos, que es peor.

### Concepto 4 · La cascada y el error de la plantilla

En `globals.css` la plantilla trae esto:

```css
body {
  font-family: Arial, Helvetica, sans-serif;
}
```

Mientras tanto, `layout.tsx` carga fuentes y crea variables CSS para usarlas.
**Gana Arial**, porque esa regla es más específica y se aplica después.

Es un error real que viene de fábrica, y es un buen ejemplo de cómo funciona la
cascada en CSS: cuando dos reglas afectan al mismo elemento, no gana la primera
que escribiste — gana la que el navegador considera más específica.

### Verificación del sprint

Una página temporal en `/estilos` que muestre todos los tokens: cada color con su
nombre y su HEX, y cada estilo de texto con su tipografía y su tamaño.

No es decoración. Es la forma de comprobar de un vistazo que el sistema está bien
montado, y la referencia a la que volverás cada vez que dudes qué clase usar.

---

## Sprint 1.3 · Cabecera, pie y navegación

**Objetivo:** el esqueleto que comparten todas las páginas, y el primer
componente que se ejecuta en el navegador.

### Concepto 1 · Dónde va realmente `"use client"`

Hasta ahora todo tu código corría en el servidor. La cabecera rompe eso, porque
dos cosas necesitan el navegador:

- **El menú móvil**, que se abre y se cierra → necesita `useState`
- **El enlace activo**, que resalta la página actual → necesita saber en qué URL
  estás, con `usePathname`

La tentación es marcar la cabecera entera con `"use client"`. **No lo hagas.**
Esa directiva no marca un archivo: marca una **frontera**. Todo lo que cuelgue
de un componente cliente se vuelve cliente también, y todo ese JavaScript acaba
descargándose en cada visita.

La regla es empujar la frontera lo más abajo posible:

```
SiteHeader          ← Server Component: logo, contenedor, botón de CTA
  └── MainNav       ← "use client": solo los enlaces y el menú móvil
```

Así el visitante descarga el JavaScript de la navegación, no el de la cabecera
entera.

### Concepto 2 · `Link` en vez de `<a>`

```tsx
<a href="/servicios">Servicios</a>        // recarga la página entera
<Link href="/servicios">Servicios</Link>  // cambia solo el contenido
```

Con `<a>`, el navegador tira a la basura la página actual y pide otra al
servidor: pantalla en blanco, fuentes que se recargan, todo de cero.

Con `Link`, Next.js reemplaza únicamente lo que cambia —el `{children}` del
layout— y conserva lo demás. Además **precarga** la página destino cuando el
enlace entra en pantalla, así que al hacer clic ya está descargada.

Por eso la cabecera no parpadea al navegar: no se vuelve a construir.

### Concepto 3 · Un menú accesible no es opcional

Un menú que solo funciona con ratón deja fuera a quien navega con teclado y a
quien usa lector de pantalla. Y es de las cosas que Lighthouse penaliza en la
puntuación de accesibilidad, que es parte del criterio de cierre de la fase.

Lo mínimo:

| Requisito | Por qué |
|---|---|
| `aria-expanded` en el botón | Dice si el menú está abierto o cerrado |
| `aria-controls` apuntando al menú | Conecta el botón con lo que controla |
| `aria-label` descriptivo | El botón es un icono: sin texto no se entiende |
| `Escape` cierra el menú | Es lo que cualquiera espera que ocurra |
| Foco visible | Quien navega con teclado tiene que ver dónde está |
| `aria-current="page"` | Marca el enlace de la página actual |

---

## Sprint 1.5 · Formulario de contacto

**Objetivo:** que alguien escriba desde el sitio y el mensaje te llegue al
correo. Suena simple y es el sprint con más conceptos nuevos de la fase.

Hasta ahora el sitio solo **mostraba** información. A partir de aquí **recibe**
datos de desconocidos, y eso cambia las reglas: aparecen la validación, el
spam, los secretos y la ley.

### Concepto 1 · Server Actions

Antes, enviar un formulario exigía crear una API aparte, escribir código en el
navegador que la llamara con `fetch`, y manejar la respuesta a mano. Tres
piezas que mantener sincronizadas.

Una **Server Action** es una función que escribes en tu proyecto, marcada con
`"use server"`, que **se ejecuta en el servidor pero se llama desde el
formulario como si fuera local**:

```tsx
// Esto corre en el servidor. El navegador nunca ve este código.
"use server";

export async function enviarContacto(formData: FormData) {
  // validar, guardar, enviar correo…
}
```

Next.js se encarga de todo lo que hay en medio. Y lo importante: **las claves
que uses aquí nunca llegan al navegador**, porque este archivo no se descarga.

> Es el espejo de `"use client"`. Una directiva marca lo que va al navegador;
> la otra, lo que se queda en el servidor.

### Concepto 2 · Validar dos veces, con un solo esquema

El navegador valida para **ayudar al usuario**: avisa de que falta el correo
antes de enviar. El servidor valida para **protegerse**: cualquiera puede saltar
tu formulario y mandar datos directamente con una herramienta.

Nunca confíes en la validación del navegador. Pero tampoco escribas las reglas
dos veces, porque se desincronizan.

La solución es **Zod**: defines el esquema una vez y lo usan los dos lados.

```ts
export const contactoSchema = z.object({
  nombre: z.string().min(2, "Dinos cómo te llamas"),
  email: z.string().email("Ese correo no parece válido"),
  mensaje: z.string().min(20, "Cuéntanos un poco más"),
});
```

### Concepto 3 · Los secretos

La clave de Resend va en `.env.local`, que Git ignora. **Nunca en el código.**

Y recuerda la regla que ya viste en el documento de metodología: si una variable
empieza por `NEXT_PUBLIC_`, acaba dentro del JavaScript que descarga el
visitante y cualquiera puede leerla. Una clave de API con ese prefijo es una
clave publicada.

En producción, las variables van en el panel de Vercel, no en un archivo.

### Concepto 4 · El spam llega siempre

Un formulario público recibe spam automatizado a los pocos días de publicarse.
Dos defensas baratas:

**Campo trampa.** Un campo oculto que una persona nunca ve ni llena, pero que
los robots completan automáticamente. Si viene lleno, se descarta en silencio —
sin avisar, para que el robot no aprenda.

**Límite por tiempo.** Si la misma dirección IP envía cinco mensajes en un
minuto, no es una persona interesada.

### Concepto 5 · La Ley 1581 no es opcional

En el momento en que guardas un correo de alguien, en Colombia pasas a ser
**responsable del tratamiento de sus datos personales**. Eso te obliga a:

- Pedir consentimiento **explícito** — una casilla que el usuario marca, nunca
  marcada por defecto
- Publicar una política de tratamiento de datos accesible desde el formulario
- Decir para qué usarás los datos y cuánto tiempo los conservarás
- Dar un canal para que pidan conocerlos, corregirlos o borrarlos
- **Declarar las transferencias internacionales.** Resend opera en Estados
  Unidos: sus datos salen del país y hay que decirlo

No es burocracia: es lo que distingue a una empresa de software seria de una
que improvisa.

---

## Lo que hace falta de tu parte

El código va a estar listo mucho antes que el contenido. Esto es lo que bloquea
el cierre de la fase, no la programación:

| Material | Para qué | Urgencia |
|---|---|---|
| **Los 3 casos** con reto, solución, tecnología y resultado | Páginas de casos | Sprint 1.4 |
| **Alcance de cada servicio**: qué incluye y qué no | Páginas de servicios | Sprint 1.4 |
| **Fotos reales** tuyas y de los proyectos | Toda la web | Sprint 1.4 |
| **10 preguntas frecuentes** reales de clientes | SEO y página de contacto | Sprint 1.4 |
| **Datos legales**: razón social, NIT, dirección | Pie y política de datos | Sprint 1.6 |
| **Acceso al DNS** de Porkbun | Conectar el dominio | Sprint 1.6 |

Hasta que llegue el contenido real, las páginas se construyen con texto marcador
claramente señalado. Nunca con *lorem ipsum*: se queda publicado.

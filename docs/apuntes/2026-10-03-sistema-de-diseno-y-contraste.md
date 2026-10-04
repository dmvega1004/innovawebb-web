<!--
CÓMO USAR ESTA PLANTILLA

· Un archivo por SESIÓN de trabajo, no por ejercicio.
  Una sesión es un bloque continuo de trabajo, típicamente de 1 a 3 horas.
  Los ejercicios van dentro, como subsecciones de "Qué hice".

· Nombre del archivo:  apuntes/AAAA-MM-DD-tema.md
  Ejemplo: apuntes/2026-10-02-fase-0-entorno.md
  La fecha delante los ordena solos.

· Copia este archivo, no lo edites. Cada sesión parte de una copia limpia:
  cp docs/_plantilla-apuntes.md docs/apuntes/2026-10-02-tema.md

· Los apuntes NO se reescriben. Si más adelante entiendes mejor algo que hoy
  anotaste a medias, escríbelo en el apunte NUEVO. El diario conserva la
  trayectoria, y ver cómo evolucionó tu comprensión vale más que tener cada
  archivo "correcto".

· Escribe con tus palabras. Si tienes que mirar el informe para redactar la
  sección 5, ese punto todavía no estaba entendido: vuelve, léelo, cierra el
  informe y escríbelo de memoria.
-->

# Fase 1 · Sitio institucional en producción

**Fecha:** 2026-03-10
**Fase:** F1
**Tiempo dedicado:** ~2h

---

## 1. Qué iba a hacer y qué esperaba

> Escribe esto **antes** de empezar. Dos o tres líneas.
> Es tu hipótesis: sin ella no hay forma de detectar cuándo te equivocaste.

Objetivo de hoy:
El objetivo de esta fase es crear y plasmar la pagina web donde definimos la parte visual, colores, tipo grafia y demas, esta fase no termina hasta que el sitio este hecho y cumpla con las siguientes condisiones:
1. que el sitio responda con el dominio `https://innovawebb.com`
2. que el sitio web cumpla y obtenga una calificacion buena en la herramienta oficial de evaluacion de rendimiento de Google
3. LCP por debajo de **2 segundos** en pocas palabras que el rendimiento en pantalla del elemento mas grande que el usuario ve al entrar a la pagina
4. cero errores en la consola del navegador y cualquier error documentarlo 
5. habilitar el formulario de contacto donde el cliente pueda enviar correo y llegar a la bandeja de entrada
6. que se reponsive para movil con teclado y contraste suficiente

Lo que espero que pase:
cumplr los objetivos y que la pagina en esta primera fase quede publicada y funcionando
---

## 2. Qué hice

> Los pasos reales, en orden. Incluye los comandos tal como los escribiste.

para esta fase se esta generando sprints donde cada sprint termina con algo verificable el siguiente no se empiesa hasta que el anterior este bien hecho y commiteado,hasta e momento se ejecuto lo siguiente:
sprint 1.1 Entender el código que ya existe y adaptarlo, lo primero fue leer, analizar e interpretar lo que el generador creo son dos archivos especificos 
`src/app/layout.tsx`
layout.tsx define la estructura base y global de la aplicación. Aquí se configuran los metadatos, las fuentes, los estilos globales y los elementos que deben aparecer en todas las páginas, como el Header y el Footer. El contenido específico de cada página se inserta mediante {children}.
para entender este archivo layout.tsx basicamente este archivo es la estructura general y sirve para definir contenido una sola vez y evitar repetirlo. Al estar en la carpeta raíz, Next.js toma cualquier página nueva (page.tsx) que este creado y la envuelve por defecto dentro de este layout. Es como una plantilla permanente que abraza automáticamente todo lo que construyas por debajo de ella.
y globals.css Contiene las reglas visuales que afectan a toda la aplicación. Cuando hablamos de "estilos" en el desarrollo web, nos referimos exactamente al maquillaje y la decoración: colores de fondo, tipografías (tipos de letra), tamaños de texto, márgenes, bordes de los botones y sombras.

sprint 1.2 sistema de diseño aqui se definio que los colores y las tipografías del proyecto sean los de InnovaWebb, declarados **una sola vez** y disponibles en todo el sitio. se tomo la desicion de sin modo oscuro en esta fase 1 con el sitio ya publicado en la fase 2 se define si se mantiene asi o se pone en modo oscuro. para este sprint se definieron los siguientes conceptos: Token de diseño, Tailwind v4 y `@theme`, Cómo carga las fuentes Next.js, La cascada y el error de la plantilla
se contruyo una pagina temporal en /estilos que muestra los tokens cada color con su nombre y su HEX

Sprint 1.3 · Cabecera, pie y navegación
aqui diseñamos la cabecera y el pie de pagina del sitio web 
La cabecera, el pie y las seis páginas marcador funcionan, y las cinco comprobaciones pasan
Servidor o cliente, y por qué ahí

┌───────────────────────────┬──────────┬─────────────────────────────────────────────────────────────────────────────┐
│        Componente         │   Tipo   │                                   Motivo                                    │
├───────────────────────────┼──────────┼─────────────────────────────────────────────────────────────────────────────┤
│ SiteHeader                │ Servidor │ El logo, el CTA y el contenedor no cambian nunca: no necesitan JavaScript   │
│                           │          │ en el navegador.                                                            │
├───────────────────────────┼──────────┼─────────────────────────────────────────────────────────────────────────────┤
│ MainNav                   │ Cliente  │ Necesita estado (menú abierto o cerrado), eventos (clic, Escape) y          │
│                           │          │ usePathname(), que solo existe en el cliente.                               │
├───────────────────────────┼──────────┼─────────────────────────────────────────────────────────────────────────────┤
│ SiteFooter                │ Servidor │ Es contenido fijo.                                                          │
├───────────────────────────┼──────────┼─────────────────────────────────────────────────────────────────────────────┤
│ PlaceholderPage y las 6   │ Servidor │ Son texto estático.                                                         │
│ páginas                   │          │                                                                             │
└───────────────────────────┴──────────┴─────────────────────────────────────────────────────────────────────────────┘

La frontera va en MainNav porque es la pieza más pequeña que de verdad necesita el navegador. El JavaScript que se envía al visitante es solo el del menú. Si la directiva estuviera en SiteHeader, se enviaría también el logo y el CTA, sin ganar nada. Un Server Component sí puede renderizar dentro a un Client Component (SiteHeader contiene a MainNav); lo que no se puede es lo contrario: importar un componente de servidor desde uno de cliente.

---

## 3. Qué pasó de verdad

> Sobre todo lo que **no** coincidió con tu hipótesis. Ahí está el aprendizaje.

hasta el momento o que llevamos del sprint 1.2 todo ha salido sin novedades o errores, en el transcurso de que se realicen los siguiente sprint apunto novedades  lo que pasa

## 4. Errores que aparecieron

> Copia el mensaje **literal y completo**. No lo resumas ni lo traduzcas.

```

```

**Qué significaba:**

**Cómo lo resolví:**

**Cómo lo detectaría más rápido la próxima vez:**

---

## 5. Lo que entendí

> Con tus palabras, como si se lo explicaras a alguien que no estuvo.
> Si para escribir esto tienes que volver al informe, no estaba entendido:
> vuelve, léelo, cierra el informe y escríbelo de memoria.

lo que entendi en estos dos primeros sprints, justo lo que describi antes la diferencia entre layout.tsx y globals.cssdonde donde layout es la estructura general y sirve para definir contenido una sola vez y evitar repetirlo.y globals.css Contiene las reglas visuales que afectan a toda la aplicación. Cuando hablamos de "estilos" en el desarrollo web.
### Concepto 1 · Token de diseño
segun lo que entiendo un token es un nombre que se le asigna a un valor que explica para que funciona y que se puede utilizar ese valor agregando solamente su nombre, por ejemplo si tengo un color #00B7D0 este representa un color cian y lo puedo agregar en codigo algo como esto:
button {
  background-color: #00B7D0;
}
pero en lugar de eso creo un token asi:
:root {
  --color-brand-cyan: #00B7D0;
}
donde el nombre --color-brand-cyan corresponde a ese valor y despues puedo utilizar ese nombre o token asi:
button {
  background-color: var(--color-brand-cyan);
}
los tokens tambien hacen explicito el sistema en pocas palabras significa que los tokens me dicen cuales son las reglas visuales del sitio web

### Concepto 2 · Tailwind v4 y `@theme`
lo que entendi de este concepto primero entendi la diferencia entre tailwind 4 y tailwind 3 basicamente tailwind 3 era como tener tailwind.config.js alli se configuraba, colores, fuentes, tamaños, etc en tailwind 4 gran parte de esa configuracion puede vivie en CSS en un bloque @theme.
@import "tailwindcss";

@theme {
  --color-brand-cyan: #00B7D0;
  --font-display: var(--font-poppins), sans-serif;
}


en pocas palabras el archivo CSS no solamente contiene estilos tambien la definicion del sistema de diseño para tailwind css
lo que hace @theme se puede explicar asi tomamos como ejemplo:
@theme {
  --color-brand-cyan: #00B7D0;
}
le decimos a tailwind "Quiero crear un color de diseño llamado brand-cyan, cuyo valor es #00B7D0."
tailwind reconoce que color - --color-brand-cyan
apartir de ese nombre genera la utilidad correspondiente:
<div className="bg-brand-cyan">
para ese ejemplo significa Usa --color-brand-cyan como color de fondo. mientras <p className="text-brand-cyan"> significa Usa --color-brand-cyan como color del texto. y <div className="border-brand-cyan"> Usa --color-brand-cyan para el borde.

navigation.ts: este archivo define  la lista de enlaces principales del menu como lo es servicios, casos, procesos, nosotros, contacto, donde export type NavLink = {... define que es lo que debe tener un enlace una ruta href y un texto label
export const mainNavLinks: NavLink[] = [... define cuales deben ser esos enlaces
layout.tsx aqui es basicamente la estructura que envuelve todas las paginas donde se realizan las importaciones de tipo metadata, importa las fuentes popins y lato
despues se configuran const poppins = Poppins({
se realiza las importacion de Header, Footer y CSS global que se van a utilizar en toda la pagina

export const metadata: Metadata = {
aqui se crea una constante llamada metada, aqui tenemos el titulo de la pagina y la describcion en el navegador 

export default function RootLayout({ children }: LayoutProps<"/">) { se exporta y se crea el componente llamado RootLayout
despues encontramos La etiqueta <html>  Aquí se configura el elemento HTML, lang="es", className

despues tenemos el <body>Aquí empieza el contenido visible de la aplicación.
<SiteHeader /> el header se utiliza el componente que importamos 
lo mismo con el Footeres el componente del pie de página.
Al igual que el Header, se coloca aquí para no tener que escribirlo manualmente en cada página.
layout.tsx define la estructura base y global de la aplicación. Aquí se configuran los metadatos, las fuentes, los estilos globales y los elementos que deben aparecer en todas las páginas, como el Header y el Footer. El contenido específico de cada página se inserta mediante {children}.

1. ¿Por qué "use client" va en MainNav y no en SiteHeader?

Porque MainNav es el componente que necesita interactividad del navegador.
¿Qué pasaría si pusieras "use client" en SiteHeader?
El SiteHeader completo se convertiría en un Client Component.
Eso significa que estarías haciendo cliente un componente más grande de lo necesario.

2. ¿Cuál es la línea que demuestra físicamente que MainNav.tsx necesita ejecutarse en el cliente?
const [isOpen, setIsOpen] = useState(false);

3. ¿Qué diferencia hay entre <Link> y <a>?
<a>
Es el enlace HTML tradicional
<Link>Link está diseñado para la navegación interna de una aplicación Next.js

¿Y por qué la cabecera no parpadea?

Porque el cambio de una ruta interna mediante Link no implica necesariamente volver a cargar todo el documento desde cero.

4. Los cinco casos del patrón «el nombre es la configuración» que ya has visto en Next.js
1. layout.tsx: app/layout.tsx nombre layout Este archivo define un layout para esta parte de la aplicación.
2. page.tsx: app/page.tsx nombre page.tsx Este archivo representa una página/ruta.
3. globals.css: app/globals.css se utiliza como hoja de estilos global.
En layout.tsx tenemos
import "./globals.css";
y esos estilos quedan disponibles globalmente.
4. loading.tsx: app/loading.tsx Next.js interpreta ese archivo como la interfaz de carga para una ruta mientras se está cargando su contenido.

## 6. Lo que todavía no entiendo

> Siempre hay algo. Esta lista es la agenda de la próxima sesión.
> Un apunte con esta sección vacía casi siempre significa que no profundizaste.

- [ ]
- [ ]

---

## 7. Decisiones tomadas

> Solo si hubo alguna. Qué se decidió, qué alternativas se descartaron y por qué.
> Es lo que agradecerás dentro de seis meses.

| Decisión | Alternativa descartada | Motivo |
|---|---|---|
|  |  |  |

---

## 8. Para mi yo del futuro

> Una frase. Lo que te habría ahorrado tiempo saber al empezar esta sesión.

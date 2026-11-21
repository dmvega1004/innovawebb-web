# Documentación del proyecto · InnovaWebb Web

Esta carpeta es el material de estudio del proyecto. Vive dentro del repositorio
y se versiona junto al código, así que cada apunte queda ligado al momento exacto
en que se escribió.

No es documentación para otros. Es para ti dentro de seis meses, cuando no
recuerdes por qué tomaste una decisión.

---

## Índice

| Archivo | Contenido |
|---|---|
| [`fase-0-entorno.md`](./fase-0-entorno.md) | Entorno de desarrollo y creación del proyecto |
| [`fase-1-sitio.md`](./fase-1-sitio.md) | Sitio institucional: plan, sprints y conceptos |
| [`fase-1-repaso-y-metodo.md`](./fase-1-repaso-y-metodo.md) | Repaso completo de la F1, método de apuntes, autoevaluación y material externo |
| [`fase-2-contenido.md`](./fase-2-contenido.md) | Que te encuentren: SEO local, datos estructurados, blog y modo oscuro |
| [`fase-3-base-de-datos.md`](./fase-3-base-de-datos.md) | Que ningún contacto se pierda: base de datos, contactos y cotizador |
| [`proteccion-de-datos.md`](./proteccion-de-datos.md) | Guía de estudio de la Ley 1581: normas, qué debe tener la política y qué averiguar |
| [`infraestructura.md`](./infraestructura.md) | Dominio, cuentas y servicios contratados |
| [`errores-comunes.md`](./errores-comunes.md) | Cómo leer errores + catálogo de los ya resueltos |
| [`revisar-un-pr.md`](./revisar-un-pr.md) | Cómo revisar un PR antes de fusionarlo: qué mirar en cada pestaña y cuándo parar |
| `_plantilla-apuntes.md` | Plantilla para tus apuntes diarios |
| `apuntes/` | Tus apuntes, uno por sesión de trabajo |

---

## Cómo se organiza

Hay dos tipos de documento y no conviene mezclarlos:

**Informes de fase** (`fase-N-*.md`) — los escribo yo. Explican qué se hizo, con
qué fin y qué conceptos hay detrás. Son la referencia.

**Apuntes** (`apuntes/AAAA-MM-DD-tema.md`) — los escribes tú. Son el registro de
lo que entendiste, lo que te costó y lo que todavía no te cuadra. Son lo que de
verdad produce aprendizaje.

Leer el informe sin escribir el apunte no sirve de mucho. La sensación de
"esto lo entendí" al leer es casi siempre falsa: solo se verifica al intentar
explicarlo con tus palabras.

---

## El método de estudio

### Por qué este método y no "ver tutoriales"

Un tutorial te da la ilusión de competencia. Ves a alguien resolver un problema,
sigues los pasos, funciona, y el cerebro registra "sé hacer esto". Pero no
aprendiste a resolverlo: aprendiste a copiarlo. La prueba llega cuando algo falla
y no hay un siguiente paso que copiar.

Lo que sí produce aprendizaje es **recuperar información desde tu memoria**, no
reconocerla en una pantalla. Por eso el método se apoya en explicar, no en leer.

### Los cuatro pasos de cada sesión

**1. Antes de tocar nada: escribe qué vas a hacer y qué esperas que pase.**

Dos líneas bastan. Es lo que convierte cada tarea en un experimento con hipótesis.
Cuando el resultado no coincide con lo que esperabas, ahí está el aprendizaje — y
sin la hipótesis escrita, ese momento pasa desapercibido.

**2. Durante: anota los errores literales.**

Copia y pega el mensaje de error completo, no lo resumas. Los mensajes de error
son el idioma en el que el sistema te habla, y aprender a leerlos es la mitad del
oficio. Un error que entiendes deja de dar miedo.

**3. Después: explica en voz alta lo que hiciste, sin mirar.**

Si te trabas, ahí está el hueco. Vuelve al informe, resuelve ese punto concreto
y repite. Esto se llama *recuperación activa* y funciona mucho mejor que releer.

**4. Cierra con la pregunta abierta.**

Termina cada apunte con algo que todavía no entiendes. Siempre hay algo. Esa
lista es la agenda de la siguiente sesión, y además impide el autoengaño de
"ya lo domino todo".

### La regla de los 90 minutos

Si llevas más de hora y media atascado en el mismo error, para y escribe en el
apunte: qué esperabas, qué pasó, qué probaste. La mitad de las veces la solución
aparece mientras lo redactas, porque escribir obliga a ordenar lo que en la
cabeza estaba revuelto. La otra mitad, ya tienes la pregunta bien formulada para
preguntarla.

### Cómo usar la IA sin dejar de aprender

| Pide esto | No pidas esto |
|---|---|
| "Explícame por qué esto funciona así" | "Escríbeme el archivo completo" |
| "Revisa este código que escribí" | "Arréglalo tú" |
| "Dame tres ejercicios sobre este concepto" | "Hazme el ejercicio" |
| "¿Qué significa este error?" | "Quita el error" |

La regla práctica: **si no puedes explicar línea por línea lo que acabas de
pegar, bórralo y vuelve a escribirlo.** Pegar código que funciona sin entenderlo
se siente como avanzar y es exactamente lo contrario — en la fase 4, depurando
permisos de base de datos, no vas a poder arreglar lo que no escribiste.

---

## Autoevaluación

Cada informe termina con preguntas. No son un trámite: si no puedes responderlas
con tus palabras y sin mirar, esa fase no está cerrada todavía, aunque el código
funcione.

Responderlas **por escrito** es parte del método. Responderlas mentalmente no
cuenta, porque el pensamiento tolera huecos que la escritura no perdona.

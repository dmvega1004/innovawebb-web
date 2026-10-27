<!--
BORRADOR — Cuarto artículo del blog

Claude Code lo convierte en MDX. La prosa la redacta él; lo que NO puede
cambiar son las cifras ni la distinción entre lo vivido y lo documentado.

⚠️ RESTRICCIONES DE VERACIDAD:

  1. Las cifras (503 MB, 465 MB, 11 MB, ~9 MB, 987 MB) son mediciones
     reales del repositorio el 26 de octubre de 2026. No redondear ni
     inventar otras.
  2. SEPARAR lo que nos pasó de lo que puede pasar. Los builds colgados y
     el `rm -rf` colgado los vivimos. El desalojo de archivos por
     «Optimizar el almacenamiento del Mac» NO nos pasó: es
     comportamiento documentado de macOS y se presenta como riesgo, no
     como experiencia. Esta distinción es la columna vertebral del
     artículo y no se puede difuminar.
  3. NO decir que iCloud corrompe datos ni que borra archivos. Lo que
     hace es retirar la copia local y dejar la de la nube.
  4. NO decir cuánto tiempo se perdió. No está registrado.
  5. Los 5 GB del plan gratuito de iCloud son un dato público y estable.
     Cualquier otro precio o cuota NO se menciona, porque cambia.
  6. NO convertir esto en una recomendación de producto ni en una crítica
     a Apple. El artículo explica un mecanismo.
  7. NO decir que esto afecta al rendimiento del sitio publicado. Es un
     problema de la máquina de desarrollo.

  Longitud objetivo: 900–1.300 palabras.
-->

# El build que no usaba CPU

**Descripción (meta):** `pnpm build` se quedaba parado sin consumir
procesador y `rm -rf` tampoco terminaba. No era el código ni era Next.js:
era iCloud sincronizando medio gigabyte de archivos que se regeneran
solos.

**Para quién:** desarrolladores que trabajan en macOS. Artículo técnico,
no vende nada.

---

## El síntoma

Un `pnpm build` que no avanza.

No da error. No escupe una traza. No se cae. Simplemente **se queda
quieto**, y lo desconcertante es que el ventilador tampoco suena. El
Monitor de Actividad confirma lo que ya sospechas: el proceso no está
usando procesador.

Un build lento consume CPU. Uno parado sin consumirla no está trabajando:
**está esperando algo.**

Y la pista que lo convierte en un rompecabezas de verdad llega al intentar
empezar de cero:

```sh
rm -rf .next
```

Tampoco termina.

Borrar una carpeta es de las operaciones más simples que hace un sistema
de archivos. Si eso se cuelga, el problema no está en tu código, ni en tu
gestor de paquetes, ni en el compilador.

## Qué estaba pasando

El repositorio vivía en `~/Documents/`. En macOS, esa carpeta —junto con
el Escritorio— **la sincroniza iCloud Drive** si tienes la opción activada,
que viene activada por defecto.

Y `.next` son miles de archivos de compilación que se reescriben enteros
en cada build.

Mientras iCloud mantiene un archivo abierto para subirlo, el sistema no
permite sobrescribirlo ni borrarlo. La operación **no falla: espera**. Por
eso no hay mensaje de error y por eso no hay consumo de procesador. Hay
dos programas trabajando sobre los mismos miles de archivos, uno
intentando reescribirlos y el otro intentando subirlos a la nube.

Cuando medimos qué se estaba sincronizando, el reparto era este:

| Carpeta | Tamaño | ¿Se regenera sola? |
|---|---|---|
| `.next` | 503 MB | Sí, en cada build |
| `node_modules` | 465 MB | Sí, con `install` |
| `.git` | 11 MB | No — es el historial |
| El trabajo real (código, contenido, documentación) | **~9 MB** | No |
| **Total** | **987 MB** | |

**De casi un gigabyte sincronizándose, el trabajo real eran nueve
megabytes.** El 99% restante eran archivos que la máquina reconstruye sola
en un par de minutos.

## El riesgo que todavía no habíamos tenido

Lo anterior nos pasó. Esto no, pero conviene saberlo porque es peor y es
más difícil de diagnosticar.

iCloud tiene una opción llamada **«Optimizar el almacenamiento del Mac»**.
Cuando el disco se queda corto, retira la copia local de los archivos que
considera poco usados y deja solo la de la nube. El archivo sigue
apareciendo en el Finder; simplemente ya no está en el disco.

Si eso ocurre con un archivo de `node_modules`, el build falla diciendo
que un módulo no existe. Existe, y además lo ves en pantalla — pero no
está en la máquina. Es la clase de error en la que se pierden horas,
porque todo lo que miras parece correcto.

## Cómo reconocerlo

Tres señales que juntas no dejan lugar a dudas:

```sh
du -sh .next                     # cientos de MB
pwd | grep -q Documents && echo "⚠️  dentro de iCloud"
brctl log --wait --shorten       # actividad de iCloud en vivo
```

`brctl` es la herramienta de línea de comandos de iCloud y casi nadie la
conoce. Si el proceso está parado y ahí ves movimiento sobre archivos de
tu proyecto, ya tienes el diagnóstico.

## La solución

Borrar `.next` y volver a compilar no sirve: se regenera y vuelve a
bloquearse. Hay que **sacar el proyecto de las carpetas que sincroniza
iCloud**.

```sh
mkdir -p ~/Developer
mv ~/Documents/mi-proyecto ~/Developer/
cd ~/Developer/mi-proyecto
rm -rf .next                     # ahora sí termina
pnpm build
```

Elegimos `~/Developer` porque macOS la reconoce como carpeta de desarrollo
y le pone su propio icono, pero sirve cualquier ruta fuera de `Documents`
y `Desktop`.

Mover la carpeta no rompe nada: Git guarda sus rutas de forma interna y el
historial viaja dentro de `.git`, así que el repositorio sigue
funcionando exactamente igual en su nueva ubicación.

El primer build después de mover compiló en **2,5 segundos**.

> **Si `node_modules` da errores raros después de mover**, es que iCloud ya
> había retirado la copia local de algún archivo. Un `install` lo
> reconstruye.

## La regla que queda

La pregunta no es «¿dónde guardo mis proyectos?». Es otra, y vale para
cualquier servicio de sincronización:

> **Lo que se regenera solo no se respalda.**

`node_modules`, `.next`, `.turbo`, `dist`, `build` y `__pycache__` no son
tus datos. Son el resultado de aplicar un comando a tus datos. Si
desaparecieran ahora mismo, un `install` y un `build` los traen de vuelta.

Tus datos son el código, el contenido y el historial de Git — y ese
historial ya está respaldado en el servidor remoto, que es mejor copia de
seguridad que cualquier carpeta sincronizada.

Dicho de otro modo: **es el mismo criterio que ya aplicas en el
`.gitignore`.** Lo que no merece entrar en el repositorio tampoco merece
entrar en la nube. La lista es casi la misma, y por la misma razón.

## El principio más general

Más allá de iCloud, este caso enseña a leer una categoría entera de
problemas.

> Un proceso parado que no consume procesador no está trabajando: está
> esperando. Y lo que espera casi nunca es la CPU — es un archivo, un
> puerto, un bloqueo o la red.

Cuando algo se cuelga, la primera pregunta no es «¿qué estoy haciendo
mal?». Es **«¿quién más está tocando esto?»**. La respuesta suele estar
fuera del programa que estás mirando.

---

<!--
NOTAS PARA QUIEN LO CONSTRUYA

- La sección «El riesgo que todavía no habíamos tenido» debe dejar
  clarísimo que no nos pasó. Si al leerla parece una anécdota propia,
  está mal escrita.
- Bloques de código: sh. Resaltado normal.
- Tono: técnico, primera persona del plural, sin vender nada.
- NO añadir cierre comercial. Termina en el principio general.
- El artículo sirve a búsquedas tipo «pnpm build se cuelga mac»,
  «next build no termina», «rm -rf colgado macOS». Que el titular y la
  descripción no se alejen de ese vocabulario.
-->

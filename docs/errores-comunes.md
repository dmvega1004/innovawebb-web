# Errores comunes y cómo leerlos

Registro de los errores que han aparecido en el proyecto, qué significaban y cómo
se resolvieron. Crece con cada fase.

Antes de buscar un error concreto, conviene tener claro el método de lectura.

---

## Cómo leer un error en la terminal

### 1. Lee de arriba abajo, no solo la última línea

La última línea suele ser el *efecto*; la causa está más arriba. El instinto de
mirar solo el final es el error más común al empezar.

### 2. Distingue los símbolos

| Símbolo | Significa | ¿Rompe algo? |
|---|---|---|
| `✓` | Éxito | No |
| `⚠` | Aviso | Normalmente no |
| `⨯` | Error | Sí |
| `ℹ` | Información | No |

Muchos avisos son informativos. Si entras en pánico con el primer `⚠`, vas a
perder tiempo persiguiendo algo que no estaba roto.

### 3. Busca el bloque de datos concretos

Los errores bien escritos incluyen el "dónde": PID, ruta de archivo, número de
línea, puerto, nombre de la variable. Esa es la parte accionable.

### 4. Mira si el error propone la solución

Sorprende cuántas veces el propio mensaje trae el comando exacto. Léelo entero
antes de buscar en internet.

### 5. Lee el código de salida

En la terminal, **0 significa éxito** y **cualquier otro número, fallo**. Una
línea como `exit code 1` al final confirma que el comando terminó mal.

### 6. Si te atascas más de 90 minutos

Para y escribe en tu apunte: qué esperabas, qué pasó, qué probaste. La mitad de
las veces la solución aparece mientras lo redactas.

---

## Catálogo de errores

### `Another next dev server is already running`

**Fase:** F0 · **Visto el:** 2 de octubre de 2026

```
⚠ Port 3000 is in use by process 4288, using available port 3001 instead.
▲ Next.js 16.3.8 (Turbopack)
✓ Ready in 275ms
⨯ Another next dev server is already running.

- Local:  http://localhost:3000
- PID:    4288
- Dir:    /Users/davidvega/Documents/INNOVAWEBB/innovawebb-web

You can access the existing server at http://localhost:3000,
or run kill 4288 to stop it and start a new one.

[ELIFECYCLE] Command failed with exit code 1.
```

**Qué significa.** Había un servidor de desarrollo anterior todavía vivo sobre la
misma carpeta. Next se negó a arrancar un segundo porque dos procesos escribiendo
en `.next/` a la vez corromperían la compilación.

Fíjate en que el aviso del puerto (`⚠`) **no** era el problema: Next ya se había
movido solo al 3001 y hasta había arrancado (`✓ Ready`). El error real (`⨯`)
vino después y era otro.

**Solución.**

```sh
kill 4288        # el PID cambia cada vez; léelo del mensaje
pnpm dev
```

**Si no sabes el PID:**

```sh
lsof -i :3000    # muestra qué proceso ocupa el puerto
```

#### Si `kill` no surte efecto

Pasó en este proyecto: tras `kill 4288` el servidor seguía ahí. **No escales a
`kill -9` sin verificar primero** — diagnosticar antes de actuar.

```sh
ps -p 4288        # ¿sigue vivo el proceso?
lsof -i :3000     # ¿quién ocupa el puerto?
```

**Si `ps` muestra el proceso** → sigue vivo, el `kill` educado no bastó:

```sh
kill -9 4288
ps -p 4288        # verificar que murió
pnpm dev
```

**Si `ps` no muestra nada** → el proceso ya murió y lo que queda es un archivo de
bloqueo obsoleto en `.next/dev/`:

```sh
rm -rf .next      # seguro: es contenido derivado, se regenera
pnpm dev
```

**Si `lsof` muestra un PID distinto** → hay otro proceso en juego; mata ese.

#### Cómo leer la salida de `lsof`

```
node  4288  davidvega  17u  IPv6  ...  TCP *:hbci (LISTEN)
node  4288  davidvega  26u  IPv6  ...  TCP localhost:hbci->localhost:50131 (CLOSED)
```

- **`LISTEN`** es la línea que importa: ese proceso retiene el puerto
- **`CLOSED`** son conexiones viejas del navegador, ya terminadas. Ruido
- **`hbci`** es el nombre simbólico del puerto 3000. macOS guarda estos nombres
  en `/etc/services` y `lsof` los traduce. Para ver números: `lsof -i :3000 -P`
- **`ttys002`** (en la salida de `ps`) es la terminal desde la que se lanzó. Si
  esa pestaña sigue abierta, `Ctrl+C` ahí es la salida más limpia

#### Por qué a veces `kill` no basta

`kill` envía **SIGTERM**: una petición educada de cierre que el proceso atiende
cuando puede. Un servidor con varios hilos de trabajo —Turbopack los usa— puede
quedarse colgado si alguno no responde.

`kill -9` envía **SIGKILL**, que el proceso no puede ignorar ni atender: el
sistema lo corta en seco. Funciona siempre, pero no da oportunidad de cerrar
archivos ni liberar recursos. Por eso es el último recurso y no el primero.

**Causa raíz.** El servidor anterior nunca se detuvo. Casi siempre es una de dos:

- Se cerró la ventana de la terminal sin pulsar `Ctrl+C`
- Se pulsó `Ctrl+Z` en lugar de `Ctrl+C`

> **`Ctrl+C` vs `Ctrl+Z`**
> `Ctrl+C` **termina** el proceso — es lo que quieres.
> `Ctrl+Z` lo **suspende**: sigue vivo y ocupando el puerto, solo que congelado.
> Para recuperar un proceso suspendido: `fg`. Para listarlos: `jobs`.

**Prevención.** Detén siempre el servidor con `Ctrl+C` antes de cerrar la
terminal. Si necesitas la terminal para otra cosa mientras el servidor corre,
abre una pestaña nueva con `Cmd+T` en lugar de suspenderlo.

---

### `A tree hydrated but some attributes... didn't match`

**Fase:** F1 · **Visto el:** 3 de octubre de 2026

```
A tree hydrated but some attributes of the server rendered HTML didn't
match the client properties.
...
-   suppresshydrationwarning="true"
-   data-lt-installed="true"
src/app/layout.tsx (26:5) @ RootLayout
```

**Qué es la hidratación.** Ocurre en dos tiempos: el servidor envía el HTML ya
construido y el navegador lo pinta (rápido, pero sin interactividad); después
llega el JavaScript de React, mira ese HTML y se engancha a él para conectar
clics, estado y menús. Ese enganche es la **hidratación**.

Para que funcione, React tiene que encontrar exactamente el HTML que él generó
en el servidor. Si lo que hay en el DOM no coincide, avisa — no puede saber cuál
de las dos versiones es la buena.

**Cómo se diagnostica.** El overlay muestra un diff con los atributos que
sobran o faltan. Ahí está la pista:

- `data-lt-installed` → extensión **LanguageTool**
- `data-gr-*`, `data-new-gr-c-s-check-loaded` → **Grammarly**
- `cz-shortcut-listen` → **ColorZilla**

Si el atributo que sobra empieza por `data-` y no lo escribiste tú, casi siempre
es una extensión del navegador.

**Cómo confirmarlo.** Abrir la página en una ventana de incógnito
(`Cmd+Shift+N`), donde las extensiones están desactivadas. Si el aviso
desaparece, era la extensión.

**Solución.** En `src/app/layout.tsx`, sobre la etiqueta `<html>`:

```tsx
<html lang="es" suppressHydrationWarning className={...}>
```

**Cuidado con el alcance:** `suppressHydrationWarning` silencia únicamente los
atributos de **ese** elemento, no los de sus hijos. Por eso en `<html>` es
seguro: tapa el ruido de las extensiones y deja intactos los avisos reales de
dentro de la aplicación.

Nunca la uses en un componente interno «para que deje de molestar». Ahí estarías
tapando un problema de verdad.

**Otras causas posibles** (si no es una extensión):

- `Date.now()`, `Math.random()` o cualquier valor que cambia entre servidor y
  cliente
- Formateo de fechas según el idioma del visitante
- `if (typeof window !== "undefined")` dentro del render
- Anidamiento inválido de etiquetas HTML (`<p>` dentro de `<p>`, `<div>` dentro
  de `<p>`)

---

### Mediciones que no cuadran: un servidor viejo sigue respondiendo

**Fase:** F1 · **Visto en:** sprint 1.4 y sprint 1.8 (7 de octubre de 2026)

Este no da un error visible en tu terminal. La única pista se queda en la salida
de un `pnpm start` que nadie mira, porque lo lanzaste en segundo plano:

```
$ next start -p 3000
⨯ Failed to start server
Error: listen EADDRINUSE: address already in use :::3000
    at <unknown> (Error: listen EADDRINUSE: address already in use :::3000)
    at new Promise (<anonymous>) {
  code: 'EADDRINUSE',
  errno: -48,
  syscall: 'listen',
  address: '::',
  port: 3000
}
[ELIFECYCLE] Command failed with exit code 1.
```

**Qué se ve.** Números que no cambian cuando deberían, o que cambian sin motivo.
Mediciones que no cuadran con el código. Las dos veces fue así:

- **Sprint 1.4:** una auditoría de accesibilidad dio 96 en lugar de 100. El
  servidor viejo servía el CSS de otro build, y con los estilos equivocados el
  contraste fallaba.
- **Sprint 1.8:** dos optimizaciones del LCP se midieron contra un servidor que
  llevaba más de veinte minutos vivo. Los resultados eran ruido y hubo que
  repetir todas las mediciones.

**Por qué pasa.** El comando es `pnpm start`, pero el proceso que queda escuchando
en el puerto se llama **`next-server`**. Un `pkill -f "next start"` busca un
nombre que no existe, no mata nada y no avisa. Después:

1. `pnpm build` reescribe `.next/` mientras el servidor viejo sigue vivo
2. El `pnpm start` nuevo falla porque el puerto está ocupado (el error de arriba)
3. El viejo sigue respondiendo con una mezcla de lo que tenía en memoria y lo que
   lee del disco, que ahora es de otro build

> **¿Es un «proceso zombi»?** En el día a día lo llamamos así, pero en Unix un
> zombi es otra cosa: un proceso que ya murió y que su padre aún no ha
> recogido. Este estaba bien vivo y respondiendo, que es justo lo peligroso.

**Cómo detectarlo.** Dos preguntas: ¿quién ocupa el puerto? y ¿desde cuándo?

```sh
lsof -nP -iTCP:3000 -sTCP:LISTEN      # qué proceso escucha en el 3000 y su PID
ps -o pid,lstart,command -p 3723      # cuándo arrancó (cambia 3723 por tu PID)
stat -f "%Sm" .next/BUILD_ID          # cuándo terminó el último build
```

Si el servidor **arrancó antes** que el último build, está sirviendo algo viejo.

Para ver el nombre real del proceso, el que no conocías:

```sh
pgrep -fl next                        # muestra «next-server (v16.3.8)»
```

**Cómo arreglarlo.** Mata por **puerto**, no por nombre, y comprueba que el puerto
queda libre antes de seguir:

```sh
kill $(lsof -ti tcp:3000)             # -t devuelve solo el PID
lsof -ti tcp:3000 || echo "libre"     # si imprime un número, sigue ocupado
pnpm build
pnpm start
```

Si después del `kill` el puerto sigue ocupado, sigue los pasos de
[Si `kill` no surte efecto](#si-kill-no-surte-efecto).

**Cómo verificar que el servidor nuevo sirve el build nuevo.** Este es el paso
que faltó las dos veces. No basta con que la página responda: también respondía
el viejo.

1. **El proceso es posterior al build.** Repite `lsof` y `ps -o lstart`: el PID
   tiene que ser otro y la hora de arranque, posterior a la de `.next/BUILD_ID`.
2. **El servidor sirve algo que solo existe en el build nuevo.** Pide algo que
   cambiaste y comprueba que está:

   ```sh
   curl -s localhost:3000/robots.txt             # una ruta nueva: 200, no 404
   curl -s localhost:3000/ | grep "97"           # un texto que cambiaste
   ```

   Si añadiste una ruta, el código pasa de 404 a 200. Si cambiaste un texto,
   tiene que aparecer el nuevo. Si no ves tu cambio, no midas.

**La lección.** Una medición contra un proceso que no sabes cuándo arrancó no es
una medición.

---

### `pnpm build` se cuelga sin consumir CPU: iCloud tiene bloqueada `.next`

**Fase:** F2 · **Visto en:** sprint 2.8 (26 de octubre de 2026)

Este no da ningún error. Es peor: no da nada. El comando se queda quieto, el
ventilador no suena y el Monitor de Actividad dice que el proceso no está
usando procesador. Parece que trabaja y no trabaja.

Y lo más desconcertante: **`rm -rf .next` también se cuelga.**

**Qué se ve.**

- `pnpm build` sin avanzar y sin consumo de CPU
- `rm -rf .next` sin terminar nunca
- A veces, builds que terminan pero con archivos a medio escribir

**Por qué pasa.** El repositorio vive en `~/Documents/`, y esa carpeta la
sincroniza **iCloud Drive**. `.next` son miles de archivos de compilación que
cambian en cada build — y iCloud intenta subirlos todos.

Mientras iCloud tiene un archivo abierto para sincronizarlo, el sistema no deja
sobrescribirlo ni borrarlo. El proceso no falla: **espera**. Por eso no hay
error y no hay consumo de CPU.

Medido el 26 de octubre: `.next` ocupaba **503 MB**. Medio gigabyte de archivos
regenerables compitiendo por tu cuota de iCloud y bloqueando cada build.

**Cómo detectarlo.** Tres señales juntas bastan:

```sh
du -sh .next                          # cientos de MB
pwd | grep -q Documents && echo "⚠️  dentro de iCloud"
brctl log --wait --shorten            # actividad de iCloud en vivo
```

Si el proceso está parado, la carpeta está dentro de `~/Documents` y `brctl`
muestra movimiento, es esto.

**Cómo arreglarlo.** No sirve de nada borrar `.next` y volver a compilar: se
regenera y vuelve a bloquearse. Hay que **sacar el repositorio de iCloud**:

```sh
mkdir -p ~/Developer
mv ~/Documents/INNOVAWEBB/innovawebb-web ~/Developer/
cd ~/Developer/innovawebb-web
rm -rf .next                          # ahora sí termina
pnpm build
```

> **Qué va en iCloud y qué no.** Los documentos sí: el brochure, el kit de
> logos, los PDF. El código compilado no. La regla simple es que **lo que se
> regenera solo no se respalda**, y `.next`, `node_modules` y `.turbo` se
> regeneran solos.

**La lección.** Un proceso parado sin consumir CPU no está trabajando: está
esperando algo. Y lo que espera casi nunca es el procesador — es un archivo,
un puerto o la red.

---

### `Cannot connect to the Docker daemon`

**Fase:** F3 · **Visto en:** sprint 3.1 (6 de noviembre de 2026)

```text
Cannot connect to the Docker daemon at unix:///Users/davidvega/.docker/run/docker.sock. Is the docker daemon running?
```

**Qué significa.** Docker Desktop estaba instalado, pero cerrado. El comando
`docker` es solo el cliente; quien ejecuta los contenedores es el *daemon*, un
programa aparte que arranca al abrir la aplicación. Por eso `docker info`
imprime primero la sección `Client` como si todo estuviera bien, y el error
aparece más abajo.

**Solución.** Abrir Docker Desktop, esperar a que la ballena de la barra de
menú se quede quieta y comprobar:

```sh
docker run --rm hello-world
```

**La lección.** Que un comando exista no significa que su servicio esté
corriendo. El código de salida (`1`) lo dice aunque la salida empiece bien.

---

### `no files matched pattern: supabase/seed.sql`

**Fase:** F3 · **Visto en:** sprint 3.1 (6 de noviembre de 2026)

```text
Seeding globals from roles.sql...
no files matched pattern: supabase/seed.sql
Restarting containers...
Finished supabase db reset on branch feat/supabase-local.
```

**Qué significa.** No es un error. `supabase/config.toml` trae por defecto
`sql_paths = ["./seed.sql"]`, un archivo opcional con datos de prueba, y el
proyecto todavía no lo tiene. La CLI avisa de que no encontró nada y sigue.

**Solución.** Ninguna. La línea `Finished` confirma que el comando terminó bien.

**La lección.** Lee hasta el final antes de reaccionar a una línea que suena
a fallo.

---

### `relation "supabase_migrations.schema_migrations" does not exist`

**Fase:** F3 · **Visto en:** sprint 3.1 (6 de noviembre de 2026)

```text
ERROR:  relation "supabase_migrations.schema_migrations" does not exist
LINE 1: select count(*) from supabase_migrations.schema_migrations;
```

**Qué significa.** Salió de una consulta de comprobación, no del sitio ni de la
CLI. Esa tabla es el historial de migraciones aplicadas, y después de un
`db reset` sin ninguna migración no existe: la base se recreó desde cero y no
hubo nada que anotar. Con una migración aplicada, la misma consulta sí responde.

**Solución.** Ninguna. Para saber si no hay migraciones aplicadas, basta con
mirar `supabase/migrations/`.

**La lección.** Un error también puede ser la respuesta correcta a una pregunta
mal planteada. Antes de arreglar, comprueba si de verdad algo está roto.

---

## Conceptos que aparecen aquí

| Término | Definición |
|---|---|
| **Proceso** | Un programa en ejecución |
| **PID** | Número único que el sistema asigna a cada proceso. Cambia en cada ejecución |
| **Puerto** | Puerta numerada de la máquina. Solo un programa puede ocupar cada una |
| **Código de salida** | Número que devuelve un comando al terminar. 0 = éxito |
| **SIGTERM** | Señal que envía `kill`. Pide al proceso que cierre ordenadamente |
| **SIGKILL** | Señal que envía `kill -9`. Corta el proceso sin avisarle. Último recurso |
| **`BUILD_ID`** | Archivo en `.next/` con un identificador nuevo en cada `pnpm build`. Su fecha dice cuándo terminó el último build |

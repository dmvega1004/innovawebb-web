# Fase 0 · Entorno de desarrollo y creación del proyecto

**Estado:** completada · 1 de octubre de 2026
**Resultado:** proyecto Next.js 16.3.8 corriendo en `localhost:3000`

---

## Dónde estamos

| Fase | Qué añade | Estado |
|---|---|---|
| **F0** | Entorno, herramientas, proyecto creado | **✅ cerrada** |
| F1 | Sitio institucional publicado en producción | ← siguiente |
| F2 | Blog, SEO y contenido | pendiente |
| F3 | Base de datos y gestión de leads | pendiente |
| F4 | Portal de clientes con autenticación | pendiente |
| F5 | Automatización e IA | pendiente |

Estás en la frontera F0 → F1. Tienes un proyecto que arranca, pero todavía no hay
nada tuyo dentro: lo que ves en `localhost:3000` es la plantilla de bienvenida de
Next.js.

---

## 1. Qué hicimos y por qué

### 1.1 Verificar antes de instalar

Lo primero no fue instalar nada: fue **mirar**. El script `verificar-entorno.sh`
solo leía — no instalaba, no borraba, no modificaba archivos.

Esto no es cautela excesiva, es método. El orden correcto siempre es:

```
diagnosticar  →  decidir  →  actuar  →  verificar
```

Instalar a ciegas sobre una máquina que ya tiene proyectos funcionando es la
forma más rápida de romper algo que funcionaba. Y de hecho el diagnóstico
encontró un problema que nadie habría sospechado.

> **Concepto: PATH**
> Cuando escribes `node` en la terminal, el sistema no sabe mágicamente dónde
> está ese programa. Recorre una lista de carpetas en orden y usa **el primero
> que encuentra**. Esa lista es la variable de entorno `PATH`.
> Si hay dos versiones de un programa instaladas, gana la que esté en la carpeta
> que aparezca antes. Casi todos los problemas de "tengo instalada la versión X
> pero me responde la Y" son esto.

### 1.2 El problema de la versión de Node

El diagnóstico encontró **Node v25.8.1**. Pasaba el mínimo de Next.js (20.9+),
así que a primera vista estaba bien. No lo estaba.

> **Concepto: Node.js**
> JavaScript nació para correr dentro del navegador. Node.js es el programa que
> permite ejecutarlo **fuera**: en tu máquina y en los servidores. Next.js, las
> herramientas de compilación y el propio `pnpm` corren sobre Node.

> **Concepto: LTS vs Current**
> Node publica dos clases de versión. **Current** trae lo más nuevo y recibe
> soporte corto. **LTS** (*Long Term Support*) se mantiene durante años con
> parches de seguridad. En producción se usa LTS; Current es para experimentar.
> Hoy la LTS activa es **Node 24**, con soporte hasta abril de 2028.

El problema real no era la novedad, sino este dato: **Vercel solo ejecuta Node
20.x, 22.x y 24.x**. La 25 no está en esa lista y nunca lo estará.

Estabas a punto de desarrollar durante meses sobre una versión que tu servidor de
producción jamás iba a ejecutar.

> **Concepto: paridad entre desarrollo y producción**
> Es el principio de que tu máquina y el servidor deben parecerse lo más posible:
> misma versión del lenguaje, mismas dependencias, misma configuración.
> Cuando no se parecen aparece el "en mi máquina funciona" — un error que solo se
> manifiesta en producción, con clientes mirando, y que es durísimo de reproducir
> porque localmente todo va bien.
> Este principio vuelve en cada fase. En F3 significará usar la misma versión de
> Postgres; en F5, el mismo modelo de IA.

Además, ese Node venía de Homebrew, que lo actualiza por su cuenta cuando corres
`brew upgrade`. Es decir: la versión de tu herramienta más crítica cambiaba sola,
sin que tú decidieras cuándo.

### 1.3 fnm: un Node distinto por proyecto

> **Concepto: gestor de versiones**
> Un programa que mantiene varias versiones de Node instaladas a la vez y decide
> cuál se usa en cada momento. `fnm`, `nvm` y `volta` hacen lo mismo; elegimos
> `fnm` porque se instala con Homebrew en un comando y es mucho más rápido.

Instalamos fnm y Node 24, pero `node -v` seguía respondiendo **v25.8.1**. Ese
momento de confusión fue, probablemente, lo más instructivo de toda la fase.

La causa: `fnm install` funcionó porque `fnm` es un programa independiente. Pero
para que fnm **controle qué node se usa**, tiene que modificar el PATH de la
terminal, y eso solo ocurre cuando la terminal ejecuta esta línea al abrirse:

```sh
eval "$(fnm env --use-on-cd --shell zsh)"
```

Esa línea estaba escrita en `~/.zshrc`, pero la terminal abierta se había
iniciado **antes** de añadirla. Nunca la ejecutó.

> **Concepto: archivos de configuración de la shell**
> `~/.zprofile` se ejecuta al iniciar sesión. `~/.zshrc` se ejecuta cada vez que
> abres una terminal nueva. Por eso un cambio en estos archivos no afecta a las
> terminales ya abiertas: **hay que reabrirlas**.
> En tu Mac el orden quedó así, y es el correcto:
> 1. `.zprofile` → `eval "$(/opt/homebrew/bin/brew shellenv zsh)"` pone Homebrew en el PATH
> 2. `.zshrc` → `eval "$(fnm env ...)"` pone fnm **por delante** de Homebrew

La lección general: **cuando un cambio de configuración "no hace efecto", la
primera sospecha es que el proceso no ha vuelto a leer esa configuración.**
Vale para la shell, para el servidor de desarrollo y para las variables de
entorno.

El `--use-on-cd` es lo que hace que fnm cambie de versión automáticamente al
entrar en una carpeta que declare la suya.

**Qué NO hicimos, a propósito:** no desinstalamos el Node de Homebrew. Sigue en
`/opt/homebrew/bin/node`, solo que ahora queda detrás en el PATH. Es la red de
seguridad: `fnm use system` vuelve a él en cualquier terminal. Y todo el cambio
se revierte comentando una línea de `.zshrc`.

> **Principio: prefiere lo reversible.**
> Ante dos soluciones que funcionan, elige la que puedas deshacer. Desinstalar es
> definitivo; reordenar el PATH no lo es.

### 1.4 Git: quién firma los cambios

Git ya estaba instalado y configurado con tu nombre y correo. Esos dos datos van
grabados en cada commit que hagas — no son un trámite, son la autoría del
historial.

### 1.5 SSH: cómo tu Mac demuestra que es tuya

GitHub necesita verificar tu identidad en cada `push`. Generamos un par de claves:

| Archivo | Qué es | Dónde vive |
|---|---|---|
| `~/.ssh/id_ed25519` | Clave **privada** | Solo en tu Mac. Nunca se comparte |
| `~/.ssh/id_ed25519.pub` | Clave **pública** | Se pega en GitHub. Da igual quién la vea |

> **Concepto: criptografía de clave pública**
> Las dos claves se generan juntas y están matemáticamente emparejadas. Lo que
> firma una, solo la otra puede verificarlo. Tu Mac firma con la privada y GitHub
> comprueba la firma con la pública que le diste.
> Lo importante: **el secreto nunca viaja por la red.** Ni siquiera GitHub conoce
> tu clave privada. Por eso es más seguro que una contraseña, que sí tiene que
> enviarse para ser comprobada.

Al conectar por primera vez apareció esto:

```
The authenticity of host 'github.com' can't be established.
ED25519 key fingerprint is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU
Are you sure you want to continue connecting?
```

> **Concepto: known_hosts y huella digital**
> Esa pregunta protege de un ataque donde alguien se interpone y se hace pasar
> por github.com. La *huella* es un resumen corto de la clave pública del
> servidor. La costumbre profesional es compararla con la que GitHub publica en
> su documentación antes de aceptar — esta coincidía.
> Tu Mac la guardó en `~/.ssh/known_hosts`. Si algún día cambia sin aviso, SSH
> se negará a conectar y hará bien.

La respuesta `Hi dmvega1004! ... but GitHub does not provide shell access` **es
el éxito**: lo de "no shell access" solo significa que GitHub no te deja abrir
una terminal en sus servidores, que es lo correcto.

De paso descubrimos que tu usuario de GitHub es `dmvega1004`, no `davidvega`.

### 1.6 Crear el proyecto

```sh
pnpm create next-app@latest innovawebb-web
```

> **Concepto: andamiaje (*scaffolding*)**
> Este comando descarga un generador que crea la estructura inicial completa:
> carpetas, configuración, dependencias y un commit inicial. No es magia ni
> código especial — genera exactamente lo mismo que habrías escrito a mano, pero
> sin las dos horas de configuración ni los errores de tipeo.

Rechazamos los valores recomendados por dos motivos concretos:

| Opción | Recomendado | Elegimos | Por qué |
|---|---|---|---|
| `src/` | No | **Sí** | Vamos a tener `content/`, `supabase/` y `docs/` en la raíz. Con `src/` queda claro qué es código de la app y qué no |
| React Compiler | No | No | Optimiza automáticamente, pero añade una capa entre lo que escribes y lo que se ejecuta. Mientras aprendes conviene ver la relación directa |

El resto lo aceptamos: TypeScript, ESLint, Tailwind, App Router, alias `@/*` y
`AGENTS.md`.

> **Concepto: alias de importación**
> Sin alias, importar desde una carpeta anidada exige rutas relativas frágiles:
> `import { Boton } from "../../../components/ui/boton"`.
> Con el alias `@/*`, siempre partes de la raíz del código:
> `import { Boton } from "@/components/ui/boton"`.
> Si mueves el archivo de sitio, la importación sigue funcionando.

### 1.7 Fijar la versión del proyecto

```sh
echo "24" > .nvmrc
```

Un archivo de dos caracteres que hace dos cosas: fnm cambia solo a Node 24 cuando
entras a la carpeta, y Vercel lo lee para usar esa misma versión al compilar.
Es el principio de paridad convertido en archivo.

---

## 2. Anatomía del proyecto

Lo que hay ahora en la carpeta, archivo por archivo:

| Archivo o carpeta | Qué es | ¿Lo tocarás? |
|---|---|---|
| `src/app/` | Las rutas. Cada subcarpeta será una URL del sitio | Constantemente |
| `src/app/page.tsx` | La página de inicio — lo que ves en `localhost:3000` | Sí, en F1 |
| `src/app/layout.tsx` | Estructura común a todas las páginas: `<html>`, fuentes, cabecera, pie | Sí, en F1 |
| `src/app/globals.css` | Estilos globales y configuración de Tailwind | Sí, en F1 |
| `public/` | Archivos servidos tal cual: logos, favicons, imágenes | Sí |
| `package.json` | Nombre, dependencias y comandos del proyecto | Poco, a mano |
| `pnpm-lock.yaml` | Versión exacta de cada dependencia y sus dependencias | **Nunca** a mano |
| `next.config.ts` | Configuración de Next.js | Rara vez |
| `tsconfig.json` | Configuración de TypeScript, incluye el alias `@/*` | Rara vez |
| `eslint.config.mjs` | Reglas de calidad de código | Rara vez |
| `postcss.config.mjs` | Conecta Tailwind con el compilador de CSS | Casi nunca |
| `.gitignore` | Qué NO se sube a Git (`node_modules`, `.next`, `.env.local`) | Alguna vez |
| `.nvmrc` | Versión de Node del proyecto | No |
| `pnpm-workspace.yaml` | Ajustes de pnpm para este proyecto | No |
| `AGENTS.md` / `CLAUDE.md` | Instrucciones para asistentes de IA que trabajen aquí | Más adelante |
| `node_modules/` | Las dependencias descargadas. Miles de archivos | Nunca. No se sube a Git |
| `.next/` | Resultado de la compilación. Se regenera solo | Nunca. No se sube a Git |

### Las dependencias que se instalaron

```json
"next": "16.3.8",          // el framework
"react": "19.2.8",         // la librería de interfaz
"react-dom": "19.2.8",     // React aplicado al navegador
"typescript": "^5",        // tipado
"tailwindcss": "^4",       // estilos
"eslint": "^9"             // calidad de código
```

> **Concepto: `^` y el archivo de bloqueo**
> El `^5` significa "la 5.x más reciente, pero no la 6". Eso permite recibir
> correcciones sin romper nada. Pero si cada quien instalara "la más reciente",
> dos personas tendrían versiones distintas.
> Por eso existe `pnpm-lock.yaml`: guarda la versión **exacta** que se instaló.
> Se sube a Git y garantiza que tu máquina, la de un colaborador y el servidor de
> Vercel instalen exactamente lo mismo. Paridad otra vez.

### Los comandos disponibles

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo con recarga automática. **Es el que usarás a diario** |
| `pnpm build` | Compila el sitio para producción. Falla si hay errores de tipos |
| `pnpm start` | Sirve lo compilado. Simula producción en tu máquina |
| `pnpm lint` | Revisa la calidad del código |

> **Concepto: servidor de desarrollo**
> `pnpm dev` deja un proceso corriendo que vigila tus archivos: cuando guardas,
> recompila y actualiza el navegador solo. Por eso la terminal queda "ocupada" —
> no está colgada, está trabajando. Se detiene con `Ctrl+C`.
> Para seguir usando la terminal, abre otra pestaña con `Cmd+T`.

---

## 3. Glosario de la fase

| Término | Definición en una línea |
|---|---|
| **PATH** | Lista ordenada de carpetas donde el sistema busca programas |
| **LTS** | Versión con soporte prolongado, la que se usa en producción |
| **Paridad dev/prod** | Que tu máquina y el servidor se parezcan lo máximo posible |
| **Gestor de versiones** | Programa que alterna entre varias versiones de Node |
| **Shell** | El programa de la terminal. El tuyo es `zsh` |
| **Clave pública / privada** | Par de claves donde el secreto nunca viaja por la red |
| **Huella (*fingerprint*)** | Resumen corto de una clave, para verificarla a simple vista |
| **Scaffolding** | Generación automática de la estructura inicial de un proyecto |
| **Alias de importación** | Atajo que evita rutas relativas frágiles |
| **Archivo de bloqueo** | Registro de versiones exactas, para instalaciones idénticas |
| **Dependencia** | Código de terceros del que depende tu proyecto |

---

## 4. Autoevaluación

Respóndelas **por escrito y sin mirar arriba**. Si alguna se te atasca, esa parte
no está consolidada.

    1. Tienes dos versiones de Node instaladas. ¿Cómo decide el sistema cuál usar?
2. ¿Por qué Node 25 era un problema si cumplía el mínimo que pide Next.js?
3. Explica "paridad entre desarrollo y producción" con un ejemplo propio.
4. Cambiaste una línea en `~/.zshrc` y no pasó nada. ¿Por qué?
5. ¿Qué pasaría si subieras `id_ed25519` (sin `.pub`) a GitHub por error?
6. ¿Por qué `node_modules/` no se sube a Git, si el proyecto lo necesita?
    7. ¿Para qué sirve `pnpm-lock.yaml` y por qué nunca se edita a mano?
8. ¿Qué diferencia hay entre `pnpm dev` y `pnpm build`?
9. ¿Por qué el archivo `.nvmrc` tiene que estar dentro del repositorio?
10. ¿Qué harías si mañana un proyecto viejo tuyo falla por la versión de Node?

---

## 5. Ejercicios

**Ejercicio 1 — Leer el PATH.**
Ejecuta `echo $PATH | tr ':' '\n'` y `which -a node`. Explica en tu apunte por
qué gana el de fnm.

¿Qué hace echo $PATH | tr ':' '\n'?
echo $PATH: imprime el valor de la variable de entorno PATH, es una lista de las carpetas donde el sistema operativo de macOS busca los programas cuando ejecuto un comando en el terminal,esta linea por lo general es una linea larga donde cada ruta esta separada por dos puntos
| (pipe): Toma el resultado del comando de la izquierda y se lo envia como entrada al comando de la deracha
tr ':' '\n': Toma el texto y reemplaza ("traduce") todos los dos puntos (:) por saltos de línea (\n).
El resutado me muestra el PATH como como una lista vertical y ordendada y en el orden exacto, en las que mi Mac busca comandos.

¿Qué hace which -a node?
which: Busca la ruta del archivo ejecutable que corre cuando escribo un comando en este caso node
-a (All): Le indica a la terminal que no se detenga al encontrar el primer ejecutable, sino que busque en todo el PATH y te liste todas las instalaciones de node que encuentre.
El resultado mi Mac me esta diciendo que tengo Node instalado en dos lugares diferentes

¿Por qué gana el de fnm?
Gana por una regla del terminal: La jerarquia del PATH funciona de arriba hacia abajo. Cuando escribo node en el terminal, el sistema no sabe donde esta. lo que hace es ir a la lista del PATH y buscar en la posicion del numero 1. Si no lo encuentra, pasa a la posición 2, luego a la 3, y así sucesivamente. En el momento exacto en que encuentra un archivo llamado node, lo ejecuta y deja de buscar.
el resultado del primer comando, la carpeta de fnm (/Users/davidvega/.local/state/fnm_multishells/.../bin) está en la línea 1 de la lista. La carpeta de Homebrew (/opt/homebrew/bin) está en la línea 4.

En conclusión: fnm "gana" porque, al configurarlo, modificó tu archivo ~/.zshrc para inyectar su propia carpeta al principio absoluto del PATH. Esto es un comportamiento intencional de los gestores de versiones: secuestran la prioridad para garantizar que cuando pidas usar node, se ejecute la versión dinámica que ellos controlan y se ignore cualquier versión global de tu sistema.

**Ejercicio 2 — Comprobar el cambio automático de versión.**
Ejecuta `node -v` dentro de `innovawebb-web` y luego en tu carpeta personal
(`cd ~`). Anota qué cambia y por qué.

comandos ejecutados:
davidvega@MacBook-Air-de-David innovawebb-web % node -v
v24.21.0
davidvega@MacBook-Air-de-David innovawebb-web % cd ~
davidvega@MacBook-Air-de-David ~ % node -v
v24.21.0
al ejecutar el comando el número de versión no cambió (ambas mostraron v24.21.0), pero sí cambió el motivo por el cual se usó esa versión.
Dentro de la carpeta innovawebb-web, fnm usó la versión 24 estrictamente porque el archivo .nvmrc se lo ordenó al entrar.
Al salir a la carpeta personal (~), como no hay un archivo .nvmrc, fnm simplemente mantuvo su propia versión global por defecto. No regresó automáticamente al Node viejo de Homebrew porque, para hacer eso, hay que pedírselo manualmente ejecutando fnm use system.   

**Ejercicio 3 — Tocar la página de inicio.**
Abre `src/app/page.tsx`, cambia cualquier texto visible y guarda sin recargar el
navegador. Describe qué ocurrió y cómo crees que funciona.
ejecute el comando para arrancar el servidor pnpm run dev abri el enlace localhost:3000 y me aparecio la pagina de defecto de Next.js, en la pagina src/app/page.tsx cambie el siguiente texto  <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50"> To get started, edit the(" ") por el siguiente:  <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Prueba, ejercicio 3 {" "}
al guardar la pagina del cambio que realice paso lo que esperaba y es que cambio el texto que mostraba en la pagina web de localhost:3000

**Ejercicio 4 — Provocar un error a propósito.**
En ese mismo archivo borra una llave `}` y guarda. Lee el error completo en el
navegador y en la terminal, cópialo al apunte y explícalo con tus palabras.
Luego deshaz el cambio.
*Este es el ejercicio más valioso de los cuatro: aprender a leer errores es la
mitad del oficio.*

ocurrio un error al arrancar el servidor ejecute pnpm run dev Arrancó en el 3001, avisó de que el 3000 estaba ocupado, y después falló con Another next dev server is already running. Había un servidor anterior que nunca se detuvo.
el servidor en una sesion previa siempre estuvo corriendo y no se cerro correctamente
lo que realice en orden:
pnpm dev → falla
Leer el error entero y localizar el PID (4288)
kill 4288 → aparentemente nada, el error se repite
Verificar en vez de escalar a ciegas: ps -p 4288 y lsof -i :3000
Confirmado que seguía vivo y en LISTEN sobre el puerto
kill -9 4288
ps -p 4288 para comprobar que murió
pnpm dev → funciona

Lo que aprendí

Tres cosas, y la segunda es la que más va a volver:

El ⚠ del puerto no era el problema. Next ya se había movido solo al 3001 y hasta había arrancado (✓ Ready). El error real era el ⨯, que vino después y era otro asunto: dos servidores sobre la misma carpeta corromperían .next/.

Verificar antes de escalar. Cuando kill no funcionó, el impulso era probar kill -9 de inmediato. Diagnosticar primero costó treinta segundos y habría evitado un camino equivocado si el proceso hubiera estado muerto — en ese caso el problema habría sido un archivo de bloqueo obsoleto y kill -9 no habría servido de nada.

El error traía la solución escrita. Decía literalmente or run kill 4288 to stop it. Leer el mensaje entero antes de buscar en internet.

Lo que todavía no entiendo
1. porque ocurrio el error y el servidor quedo pegado si yo lo habia detenido con control c
2. el comando kill que significa y que diferencia tiene con el comando kill-9

**Ejercicio 5 — Inventario.**
Abre `package.json` y escribe, sin buscar en internet, qué crees que hace cada
dependencia. Después compáralo con la tabla de arriba.

**Resolución del Ejercicio 5 (Inventario):**
*   `next`: Esta dependencia es el farmwork. **Realidad:** Efectivamente, es el farmwork de este proyecto
*   `react`: No recuerdo bien que es esta dpendencia, debe ser un tipo de listado o algo relacionado. **Realidad:** Es la libreria de la interfaz
*   `react-dom`: Pensé que era lo mismo que React. **Realidad:** Es la librería específica para aplicar React dentro del navegador web.
*   `eslint`: No recuerdo la funcion de esta dependencia **Realidad:** dependencia encargada en la calidad del codigo
*   `eslint-config-next`: No tengo la informacion completa y detallada de esta dependencia pero puede estar relacionado a la calidad del codigo
*   `tailwindcss`: esta dependencia esta dedicada al estilo del sitio **Realidad** Estilo
*   `typescript`: es el tipado pero no se el dato exacto de lo que significa **Realidad** Tipado
---

## 6. Qué sigue

Cerrar F0 del todo exige dos cosas más:

1. **Primer commit propio** con el `.nvmrc`, que ahora está sin registrar
2. **Repositorio en GitHub** y primer `push`

Y después empieza **F1**, cuyo objetivo es uno solo: `innovawebb.com` publicado y
funcionando, con 90+ en PageSpeed móvil.

Los conceptos de F1 serán: App Router y rutas por carpetas, Server Components
frente a Client Components, `layout.tsx` y metadatos, Tailwind con los tokens de
tu marca, imágenes optimizadas y despliegue con dominio propio.

---

> **Antes de seguir:** crea tu primer apunte en `docs/apuntes/` a partir de
> `_plantilla-apuntes.md` y responde las diez preguntas de autoevaluación.
> La fase no está cerrada hasta que eso exista.

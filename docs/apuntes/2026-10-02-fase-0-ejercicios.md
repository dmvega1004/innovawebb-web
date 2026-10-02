# Entorno de desarrollo y ejercicios Fase 0

**Fecha:** 2026-10-02
**Fase:** F0
**Tiempo dedicado:** ~2h

---

## 1. Qué iba a hacer y qué esperaba

> Escribe esto **antes** de empezar. Dos o tres líneas.
> Es tu hipótesis: sin ella no hay forma de detectar cuándo te equivocaste.

Objetivo de hoy:

Completar la autoevaluación y los 5 ejercicios prácticos para cerrar la Fase 0.

Lo que espero que pase: Entender cómo mi Mac prioriza las versiones de Node y ver los errores que lanza Next.js al modificar el código base.

**Ejercicio 1 — Leer el PATH.**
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

Lo que esperaba de este ejercicio es ver el listado completo de entorno PATH de las carpetas donde el sistema operativo busca los programas y en cambio con el comando which -a node me mostro cuantas veces y cuanto Node tengo instalado en mi Mac que en mi caso lo tengo en dos lugares diferentes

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

en este ejercicio esperaba que depronto me mostrara dos versiones diferentes pero en este caso me mostro la misma version dentro de la carpeta del proyecto innovawebb-web como por fuera de la carpeta 

**Ejercicio 3 — Tocar la página de inicio.**
Abre `src/app/page.tsx`, cambia cualquier texto visible y guarda sin recargar el
navegador. Describe qué ocurrió y cómo crees que funciona.
ejecute el comando para arrancar el servidor pnpm run dev abri el enlace localhost:3000 y me aparecio la pagina de defecto de Next.js, en la pagina src/app/page.tsx cambie el siguiente texto  <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50"> To get started, edit the(" ") por el siguiente:  <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Prueba, ejercicio 3 {" "}
al guardar la pagina del cambio que realice paso lo que esperaba y es que cambio el texto que mostraba en la pagina web de localhost:3000

para este ejercicio si esperaba ese cambio, el cambio del texto lo ejecute en paralelo con el terminal corriendo y el cambio se vio de inmediato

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

Lo que esperaba de este ejercicio: en este caso fue el que mas me costo porque no supe al principio que significaba este error, pero determine que el problema fue una interferencia porque el servidor al parecer habia quedado pegado en el paso anterior cuando estaba corriendo no se cerro al intentar volver a correrlo "pnpm run dev" me aparecio este error primero habia intentado con el comando kill 4288 pero no habia funcionado, tuve que determinar exactamente y confirmar que estaba corriendo en el puerto por lo que con el comando kill -9 4288 lo cerro y a correrlo nuevamente hay si ando, pero no entiendo bien el comando kill -9 4288 que hace y como funciona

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

lo que esperaba en este ejercicio era saber si tenia claro las dependencias pero hay algunas que no se exactamente que funcion cumplen en este proyecto


---

## 2. Qué hice

> Los pasos reales, en orden. Incluye los comandos tal como los escribiste.

a la hora de ejecutar cada ejercicio lo realice en el siguiente orden:
ejecute `echo $PATH | tr ':' '\n'` y `which -a node` para saber y ver el listado PATH y poder determinar porque gana fnm 
Para el segundo ejercicio ejecute `node -v` dentro de `innovawebb-web` y luego en tu carpeta personal (`cd ~`) volvi a ejecutar `node -v` donde determine que la version es igual y no cambio
Tercer ejercicio abri el archivo `src/app/page.tsx` y cambie el texto para ver el cambio y como funcionaba
para el ejercicio 4 probablemente en el paso anterior olvide cerrar y dejar de correr el servido y lo intente correr nuevamente con pnpm run dev y me aparecio el error, lo que realice en orden:
pnpm dev → falla
Leer el error entero y localizar el PID (4288)
kill 4288 → aparentemente nada, el error se repite
Verificar en vez de escalar a ciegas: ps -p 4288 y lsof -i :3000
Confirmado que seguía vivo y en LISTEN sobre el puerto
kill -9 4288
ps -p 4288 para comprobar que murió
pnpm dev → funciona
y para este ultimo ejercicio abri el archivo `package.json` busque el listado de las dependencias y intente recordadr lo que significada cada dependencia

---

## 3. Qué pasó de verdad

> Sobre todo lo que **no** coincidió con tu hipótesis. Ahí está el aprendizaje.

Lo que en realidad no coincidio con mi hipotesis fue el ejercicio 5 donde no tenia claro o por lo menos lo que creia que significada cada dependencia estaba equivocado

## 4. Errores que aparecieron

> Copia el mensaje **literal y completo**. No lo resumas ni lo traduzcas.

fueron dos errores, uno el que documente pero antes habia probocado un error que fueron los siguientes:

⨯ ./src/app/page.tsx:18:19
Error: Expected '</', got 'ident'
  16 |           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
  17 |             Prueba, ejercicio 3{" "
> 18 |             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
     |                   ^^^^^^^^^
  19 |               page.tsx
  20 |             </code>{" "}
  21 |             file.

Parsing ecmascript source code failed


 GET / 500 in 647ms (next.js: 595ms, application-code: 52ms)
[browser] Uncaught Error: ./src/app/page.tsx:18:19
Error: Expected '</', got 'ident'
  16 |           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
  17 |             Prueba, ejercicio 3{" "
> 18 |             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
     |                   ^^^^^^^^^
  19 |               page.tsx
  20 |             </code>{" "}
  21 |             file.

Parsing ecmascript source code failed


    at <unknown> (Error: ./src/app/page.tsx:18:19)
    at <unknown> (Error: (./src/app/page.tsx:18:19)
[browser] ./src/app/page.tsx:18:19
Error: Expected '</', got 'ident'
  16 |           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
  17 |             Prueba, ejercicio 3{" "
> 18 |             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
     |                   ^^^^^^^^^
  19 |               page.tsx
  20 |             </code>{" "}
  21 |             file.

Parsing ecmascript source code failed 
[browser] ./src/app/page.tsx:18:19
Error: Expected '</', got 'ident'
  16 |           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
  17 |             Prueba, ejercicio 3{" "
> 18 |             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
     |                   ^^^^^^^^^
  19 |               page.tsx
  20 |             </code>{" "}
  21 |             file.

Parsing ecmascript source code failed 
^Z
zsh: suspended  npm run dev
davidvega@MacBook-Air-de-David innovawebb-web % pnpm run dev
$ next dev
⚠ Port 3000 is in use by process 4288, using available port 3001 instead.
▲ Next.js 16.3.8 (Turbopack)
- Local:         http://localhost:3001
- Network:       http://192.168.1.7:3001
✓ Ready in 242ms
✓ Running next.config.ts took 15ms
⨯ Another next dev server is already running.

- Local:        http://localhost:3000
- PID:          4288
- Dir:          /Users/davidvega/Documents/INNOVAWEBB/innovawebb-web
- Log:          .next/dev/logs/next-development.log

You can access the existing server at http://localhost:3000,
or run kill 4288 to stop it and start a new one.

[ELIFECYCLE] Command failed with exit code 1.
davidvega@MacBook-Air-de-David innovawebb-web % pnpm run dev
$ next dev
⚠ Port 3000 is in use by process 4288, using available port 3001 instead.
▲ Next.js 16.3.8 (Turbopack)
- Local:         http://localhost:3001
- Network:       http://192.168.1.7:3001
✓ Ready in 159ms
✓ Running next.config.ts took 11ms
⨯ Another next dev server is already running.

- Local:        http://localhost:3000
- PID:          4288
- Dir:          /Users/davidvega/Documents/INNOVAWEBB/innovawebb-web
- Log:          .next/dev/logs/next-development.log

You can access the existing server at http://localhost:3000,
or run kill 4288 to stop it and start a new one.

[ELIFECYCLE] Command failed with exit code 1.

**Qué significaba:**
aqui me estaba mostrando dos errores el primero provocado aproposito que fue en la linea 17 <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
  17 |             Prueba, ejercicio 3{" "
  le quite un } al final ento fue un error de syntaxis y el segundo error si ocurrio sin darme cuenta, despues de corregir el error anterior corri nuevamente el servidor pero me aparecio el error donde tenia dos servidores corriendo a la vez sobre el mismo proyecto
  ⚠ Port 3000 is in use by process 4288, using available port 3001 instead.Next detectó el puerto ocupado e intentó ayudar moviéndose al 3001

**Cómo lo resolví:**

para el primer error simplemente agregue } al final de la linea y lo guarde, para el siguiente error ejecute el comando ps -p 4288
lsof -i :3000
ps -p 4288 pregunta si ese proceso sigue vivo. lsof -i :3000 pregunta quién ocupa el puerto. despues si ejecute kill -9 4288
ps -p 4288
pnpm dev
El ps intermedio es para verificar antes de reintentar: si no imprime nada más que la cabecera, murió.

**Cómo lo detectaría más rápido la próxima vez:**
aprendiendo a leer los errores, en el erminar me muestra el mensaje del error solo debo aprender a interpretarlos y saber cual fue la causa para darle la solucion

## 5. Lo que entendí

> Con tus palabras, como si se lo explicaras a alguien que no estuvo.
> Si para escribir esto tienes que volver al informe, no estaba entendido:
> vuelve, léelo, cierra el informe y escríbelo de memoria.

lo primero que uno debe hacer a la hora de crear un proyecto es verificar antes de instalar cualquier herramiento o archivo que se va necesitar para este proyecto en especifico, el orden que se debe seguir debe ser el mismo:
diagnosticar  →  decidir  →  actuar  →  verificar
para evitar instalar a ciegos cualquier herramienta de trabajo y mas si hay proyectos que estan funcionando para evitar dañarlos
entendi el concepto de PATH para ver el listado compelto de las carpetas en orden, ejecutando el comando $PATH: imprime el valor de la variable de entorno PATH, es una lista de las carpetas donde el sistema operativo de macOS busca los programas cuando ejecuto un comando en el terminal, con el comando which busca la ruta exacta del archivo que corre cuando escribo un comando, para este caso node me mostro la cantidad de Node instalados que en la Mac tengo instalado en dos lugares diferentes
en esta fase tambien detectamo un problema que teniamos con la version de Node teniamos la version v25.8.1 donde tuvimos que cambiar esa version a 24 porque vercel no ejecuta la version 25
aprendi sobre Git, generamos 2 claves para que github me verifique la identeidad esas claves fue una privada y una publica donde utilizamos los siguientes comandos
`~/.ssh/id_ed25519` | Clave **privada** | Solo en tu Mac. Nunca se comparte |
| `~/.ssh/id_ed25519.pub` | Clave **pública** | Se pega en GitHub. Da igual quién la vea
a la hora de crear un proyecto el comando andamiaje (*scaffolding*)** descarga un generador que crea la estructura inicial completa:
> carpetas, configuración, dependencias y un commit inicial.
algo que debo profundizar es el tema de las dpeendencias, que siginifica y para que se utiliza cada una y ademas cuantas se deben habilitar eso depende del proyecto o uno como determina cuantas se deben utilizar y cuales


## 6. Lo que todavía no entiendo

> Siempre hay algo. Esta lista es la agenda de la próxima sesión.
> Un apunte con esta sección vacía casi siempre significa que no profundizaste.

- comando exactos para cambiar la version de Node
- la definicion de fnm que es y para que se utiliza
- lo que hable de las dependencias anteriormente
- leer e interpretar para diagnosticar el fallo de algun error

---

## 7. Decisiones tomadas

> Solo si hubo alguna. Qué se decidió, qué alternativas se descartaron y por qué.
> Es lo que agradecerás dentro de seis meses. 

para solucionar el problema de los dos servidores corriendo a la vez primero verificamos y diagnosticamos antes de actuar 
ps -p 4288
lsof -i :3000
despues si ejecutamos la solucion a este error
---

## 8. Para mi yo del futuro

> Una frase. Lo que te habría ahorrado tiempo saber al empezar esta sesión.

## 9. Autoevaluación

1. Tienes dos versiones de Node instaladas. ¿Cómo decide el sistema cuál usar?
en este caso Node viene de Homebrew que se actualiza por su cuenta cuando ejecuto brew ubgrade la version de mi herramienta cambia sola.
fnm cambia solo a Node 24 cuando entro a la carpeta, y Vercel lo lee para usar esa misma versión al compilar.
La respuesta es el PATH. Cuando escribes node, el sistema no adivina: recorre una lista ordenada de carpetas y ejecuta el primero que encuentra. Nada más. Por eso tu diagnóstico mostró esto:

/Users/davidvega/.local/state/fnm_multishells/.../bin/node   v24.21.0   ← gana
/opt/homebrew/bin/node                                       v25.8.1

2. ¿Por qué Node 25 era un problema si cumplía el mínimo que pide Next.js?
el problema era con vercel, solo ejecuta Node 20.x, 22.x y 24.x la 25 no esta en la lista 

3. Explica "paridad entre desarrollo y producción" con un ejemplo propio.
la paridad entre desarrollo y produccion es mantener los entornes de mi maquina y el servidor lo mas parecido posible, mi entorno local donde escribo el codigo sea identico a donde el codigo vive y que ve los clientes el servidor para evitar el problema de que en mi maquina si funciona pero el sitio web que ve el cliente no
por ejemplo si estoy desarrollando un software tipo saas configuro mi entorno para usar SQLite, Sin embargo, mi entorno de producción está configurado en PostgreSQL con supabase
si escribo una consulta con prisma mi máquina con SQLite, todo compila y funciona, realizo el despliegue pero la app colapsa 
Para aplicar el principio de paridad, utilizo Docker para levantar un contenedor de PostgreSQL en mi propia computadora que ejecute exactamente la misma versión que tengo en produccion asi cuando despliego y realizo la consulta localmente estoy interactuando con el mismo motor que usará la aplicación en vivo

4. Cambiaste una línea en ~/.zshrc y no pasó nada. ¿Por qué?
porque ~/.zshrc se utiliza para cambiar y cada vez que abro un nuevo terminal, todo lo que esta ecrito dentro de este archivo se ejecuta automaticamente en segundo plano cada vez que abro una nueva ventana del terminal
La terminal que tenías abierta se inició antes de que esa línea existiera. Nunca la leyó. Los archivos de configuración se leen una sola vez, al arrancar el proceso — no se vigilan después.

5. ¿Qué pasaría si subieras id_ed25519 (sin .pub) a GitHub por error?
se publicaria mi clave privada que solo debe estar en mi MAC si subo sin .pub quedaria publicado en la red, ese archivo tiene mi claver que es como mi firma digital y contraseña maestra puede ocurrir suplantacion por identidad, acceso a los servidores

6. ¿Por qué node_modules/ no se sube a Git, si el proyecto lo necesita?
node_modules son las dependencias descargadas, son miles de archivos y nunca debe ser subidos a git hub basicamente por el tamaño excesivo
La razón de fondo: node_modules es contenido derivado, no código fuente. Se puede regenerar entero a partir de package.json y pnpm-lock.yaml. En Git se guarda lo que no se puede reconstruir

7. ¿Para qué sirve pnpm-lock.yaml y por qué nunca se edita a mano?
es la version exacta de dependencias y cada dependencia, basicamente su funcionamiento es asegurar que el proyecto tenga el mismo comportamiento y dependencias, es un mapa autogenerado un archivo masivo y complejo, podria romper las firmas de seguridad si intento hacer un despliegue el motor de pnpm detctara el cambio o discrepancia y abortara la instalacion con un error fatal

8. ¿Qué diferencia hay entre pnpm dev y pnpm build?
con el comando pnpm dev corro el servidor de desarrollo con recarga automatica, cada cambio que realizo lo ejecuta y muestra de inmediato en el navegador, es el comando que utilizo para el desarrollo diario y basicamento con el comando pnpm build lo que hago es tomar el codigo fuente completo lo empaqueta en su version final y definitiva en pcas palabras de ejecuta cuando el codigo ya esta listo

9. ¿Por qué el archivo .nvmrc tiene que estar dentro del repositorio?
ese archivo contiene unicamente el numero de version se incluye en el repositorio porque actua como la unica fuente de verdad sobre que version exacta de Node.js necesita el proyecto para que funcione

10. ¿Qué harías si mañana un proyecto viejo tuyo falla por la versión de Node?
lo primero seria identeificar la version de Node requerida, recordemos el orden correcto siempre es diagnosticar - decidir - actuar - verificar.
busco el archivo .nvmrc para verificar la version del proyecto
despues instalaria y usaria la version adecuada y actualizada 
ejecuto una limpieza profubda en la carpeta node_modules, borraria el rastro anterior rm -rf node_modules
ya con la version correcta de Node activa y el directorio limpio volveria a descargar las dependencias basandome estricatamente en el archivo pnpm-lock.yaml y por ultimo levanto el proyecto pnpm dev y aria un commit para documentar y guardar para evitar perder tiempo en el futuro solucionando este mismo problema
el comando preciso para reinstalar respetando el lockfile al pie de la letra:
pnpm install --frozen-lockfile

Sin --frozen-lockfile, pnpm puede actualizar el lockfile si encuentra discrepancias. Con él, falla en lugar de cambiar nada — que es lo que quieres cuando estás diagnosticando.

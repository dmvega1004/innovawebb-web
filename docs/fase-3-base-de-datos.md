# Fase 3 · Que ningún contacto se pierda

**Estado:** 🚧 **retomada el 20 de noviembre de 2026**, tras la pausa del 12
de noviembre · iniciada el 6 de noviembre · sprint 3.1 cerrado · **sprint 3.2
en curso**
**Objetivo:** que cada persona que escribe a InnovaWebb —por el formulario o
por el cotizador— quede **guardada, con su origen y su autorización**, y que
ninguna se pierda aunque falle una pieza del sistema.

---

## Por qué esta fase y no otra

La fase 2 trabajó para que te encuentren. Cuando alguien te encuentra y llena
el formulario, hoy pasa una sola cosa: te llega un correo.

Si ese correo se pierde —un filtro de spam, un buzón lleno, un fallo de
Resend—, se pierde el cliente, y **no te enteras de que existió**. Tampoco
puedes contestar preguntas básicas: cuántos contactos llegaron este mes, desde
qué página, cuántos se convirtieron en propuesta, cuántos en proyecto.

> **La diferencia que ordena toda la fase:** la fase 1 se medía con
> Lighthouse (¿está bien construido?), la fase 2 con Search Console
> (¿alguien lo ve?). La fase 3 se mide con tu propia base de datos:
> **¿quién escribió, desde dónde y qué pasó con él?**

El cotizador entra aquí y no antes porque es exactamente eso: una forma
nueva de que llegue un contacto, con más información que el formulario —el
proyecto que la persona armó y su total—. Construirlo sin una base donde
guardarlo sería construir otra vía para perder contactos.

### Dónde está esta fase en el plan completo

| Fase | Qué añade | Estado |
|---|---|---|
| F0 | Entorno de desarrollo | ✅ |
| F1 | Sitio institucional | ✅ |
| F2 | Que te encuentren | Falta el 2.9, en paralelo |
| **F3** | **Base de datos, contactos y cotizador** | **← aquí** |
| F4 | Portal de clientes con inicio de sesión | Pendiente |
| F5 | Automatización e IA | Pendiente |

<!-- En pausa desde el 12-11-2026: las semanas siguientes son comerciales,
     para conseguir el primer proyecto de InnovaWebb. El código no corre
     prisa; lo que sí sigue durante la pausa es lo que no es desarrollo: la
     consulta a la SIC (que tarda hasta 30 días hábiles), la copia semanal de
     FixTrack Pro y de taelco-ecommerce, y la contraseña de la base de
     taelco-ecommerce.

     La fase 3 arrancó el 06-11-2026, antes de cerrar la 2. El 2.9 solo lee
     Search Console con un mes de datos y no bloquea nada de esta fase, así
     que se decidió no esperarlo. -->

---

## Criterio de cierre

La fase termina cuando se cumplen estas seis condiciones:

- [ ] **Todo contacto queda guardado** —del formulario y del cotizador— con
      su origen (qué página, qué canal) y la prueba de su autorización de
      datos: fecha, hora y versión de la política que aceptó
- [ ] **Ningún contacto se pierde si falla una pieza.** Se prueba a propósito:
      con la base de datos apagada, el correo igual llega; con el correo
      caído, el contacto igual queda guardado
- [ ] **Nadie puede leer la tabla de contactos desde el navegador.** Se
      prueba a propósito con la clave pública, y la respuesta tiene que ser
      vacía
- [ ] **El cotizador está publicado** en `/cotizador` y toma sus precios de la
      misma fuente que `/servicios`. No hay ningún precio escrito dos veces
- [ ] **La política de privacidad está actualizada** para decir que los datos
      se guardan en una base de datos fuera de Colombia, con lo que respondan
      la SIC o la revisión que se haga (ver `docs/proteccion-de-datos.md`)
- [ ] **`/cotizador` medido:** peso y Lighthouse, con el criterio fijado
      **después** de medir

### Lo que deliberadamente NO es criterio de cierre

**Un número de contactos.** Igual que las posiciones en Google en la fase 2,
cuántas personas escriben no depende de esta fase. Lo que sí depende de ti es
que, cuando escriban, no se pierda ninguna.

**Un panel propio para gestionar contactos.** En esta fase el panel es el
editor de tablas de Supabase, que ya viene hecho. Un panel propio necesita
inicio de sesión, y el inicio de sesión es justo lo que construye la fase 4.
Construirlo aquí sería hacer la fase 4 a medias.

---

## Decisiones tomadas al arrancar (06-11-2026)

| Decisión | Por qué |
|---|---|
| **Supabase, plan gratuito** para empezar | Es el mismo stack de TAELCO y FixTrack Pro. Se pasa a pago cuando haya contactos reales |
| **Base de datos local con Docker** para desarrollar | Pruebas sin tocar nada real, y la misma versión de Postgres que en producción: el principio que quedó escrito en la fase 0 |
| **El cotizador, solo para desarrollo web** | Es el único servicio con niveles cerrados y adicionales con precio. En los otros tres, un cotizador sería adivinar |
| **La base de producción se decide en el 3.3**, no ahora | Ver el apartado siguiente |

### Por qué la base de producción espera

El plan gratuito de Supabase permite **dos proyectos activos por cuenta**, y
ya están ocupados: FixTrack Pro y taelco-ecommerce. Un tercer proyecto exige
el plan Pro (unos 25 USD al mes por organización, más unos 10 USD por cada
proyecto adicional).

No hace falta decidirlo todavía: con la base local, los sprints 3.1, 3.2 y
todo el código del 3.3 se construyen y prueban en tu Mac. La base de
producción solo hace falta cuando el formulario empiece a guardar de verdad,
y eso ya estaba frenado por la política de privacidad. **Las dos condiciones
llegan juntas al final del 3.3.**

Opciones para entonces: pasar la organización a Pro, o usar otro proveedor
de Postgres con plan gratuito. Se decide con números ese día.

### El riesgo que apareció de paso: FixTrack Pro

Al revisar los proyectos salió algo más importante que esta fase:
**FixTrack Pro está en el plan gratuito**, que según la documentación de
precios **no incluye copias de seguridad automáticas**. Tiene datos reales de
clientes todos los días.

Mientras no haya plan de pago, la solución es una **copia manual semanal**
(procedimiento en el sprint 3.1). Y cuando haya presupuesto para un solo plan
de pago, **el primero es el de FixTrack Pro**, no el de los contactos del
sitio.

---

## Los sprints

| Sprint | Qué se construye | Qué aprendes | Semana |
|---|---|---|---|
| **3.1** | Supabase local con Docker, migraciones en el repositorio, copia semanal de FixTrack Pro | Contenedores, migraciones, copias de seguridad | 9–15 nov |
| **3.2** | La tabla de contactos y el cliente de base de datos que solo vive en el servidor | Modelado de datos, seguridad a nivel de fila, mínimo privilegio | 20–26 nov |
| **3.3** | El formulario guarda en la base **y** envía el correo; si una pieza falla, la otra no se pierde | Sistemas que fallan bien | 27 nov–3 dic |
| **3.4** | El cotizador en `/cotizador` | Estado en el navegador, una sola fuente de verdad, coste del JavaScript | 4–17 dic |
| **3.5** | Seguimiento, aviso por correo de cada contacto, medición y cierre | Medir de dónde vienen los clientes | 18–24 dic |

Fechas reprogramadas el 20-11-2026, al retomar la fase.

**Condición para producción** (bloquea la salida del 3.3, no su código):
política de privacidad actualizada y base de producción decidida.

> **Ojo con las fechas:** el código del 3.3 se termina en su semana, pero su
> **salida a producción sigue bloqueada**. La política espera la respuesta
> de la SIC, que llegaría hacia el 31-12-2026, y la base de producción
> todavía no está decidida. El 3.3 puede cerrar con el formulario
> guardando en la base local y el sitio publicado igual que hoy.

---

## Conceptos de la fase

### Base de datos relacional

Una base de datos guarda la información en **tablas**: filas y columnas, como
una hoja de cálculo, pero con reglas que una hoja no tiene. Cada columna tiene
un tipo (texto, fecha, número) y la base **rechaza** lo que no cumple: un
correo vacío donde es obligatorio, una fecha que no es fecha.

La diferencia con una hoja de cálculo no es dónde se guarda, es **quién hace
cumplir las reglas**. En una hoja, las reglas dependen de que nadie se
equivoque. En una base, las impone el sistema.

Supabase es Postgres —la base de datos relacional de código abierto más
usada— con extras encima: un panel web, autenticación y almacenamiento de
archivos.

### Migraciones

Una migración es **un archivo con el cambio que se le hace a la base**: crear
una tabla, añadir una columna. Se guardan numeradas en el repositorio, igual
que el código, y se aplican en orden.

Así la estructura de la base tiene historia: sabes qué cambió, cuándo y por
qué, y puedes reconstruir la base desde cero ejecutando las migraciones en
orden. Es lo que permite que tu base local y la de producción sean **la
misma**, y es la razón por la que FixTrack Pro lleva 41 cambios de base de
datos sin perder un dato.

> **La regla:** la estructura de la base nunca se cambia a mano en el panel.
> Se cambia con una migración. Un cambio hecho a mano en producción es un
> cambio que tu base local no tiene y que nadie recuerda.

### Contenedores y Docker

Supabase local no es un programa: son una docena de servicios (Postgres, la
API, el panel, la autenticación…) que tendrías que instalar y configurar uno
por uno. Docker los empaqueta en **contenedores**: cada servicio con
exactamente lo que necesita, aislado del resto de tu Mac.

`supabase start` levanta todos los contenedores; `supabase stop` los apaga.
Nada se instala en tu sistema más allá de Docker.

### Seguridad a nivel de fila

Supabase da dos tipos de clave: una **pública**, pensada para usarse desde el
navegador, y una **secreta**, que salta todas las protecciones.

Con la seguridad a nivel de fila (RLS) activada y **sin reglas**, la clave
pública no puede leer ni escribir nada en la tabla. Es lo que se quiere aquí:
los contactos solo se escriben desde el servidor, con la clave secreta, y no
se leen desde ningún navegador. Nunca.

> **La regla que no se rompe:** la clave secreta jamás lleva el prefijo
> `NEXT_PUBLIC_`. Con ese prefijo, Next.js la mete en el JavaScript que
> descarga cualquier visitante.

### Sistemas que fallan bien

Un sistema con dos piezas (base de datos y correo) puede fallar de cuatro
formas. Lo que decide si es un buen sistema no es que no falle, sino **qué
pasa cuando falla una pieza**: si el contacto se pierde, o si la otra pieza
lo rescata.

Aquí la regla es simple: guardar en la base y enviar el correo son dos
intentos **independientes**. El formulario solo le dice a la persona que hubo
un error si **fallaron los dos**.

### Una sola fuente de verdad

Los precios del cotizador salen de `src/content/servicios.ts`, los mismos que
pinta `/servicios`. Si un precio estuviera escrito en dos sitios, algún día
uno cambiaría y el otro no, y el cotizador le daría a un cliente un total que
contradice tu página de precios. Es el mismo principio por el que el teléfono
y el precio del dominio ya viven en una sola constante.

### La autorización también es un dato

La Ley 1581 obliga a **conservar la prueba** de que la persona autorizó el
tratamiento de sus datos. Hoy esa prueba no existe: la casilla se marca, el
correo sale y no queda registro.

Desde esta fase, cada contacto guarda **cuándo** aceptó y **qué versión** de
la política aceptó. Si mañana cambia la política, sabes quién aceptó la
anterior.

---

## Lo que hace falta de tu parte

| Qué | Para qué | Cuándo |
|---|---|---|
| **Instalar Docker Desktop** en tu Mac | Correr Supabase local | Antes del 3.1 |
| **Hacer la copia semanal de FixTrack Pro** | Que exista una copia si algo se borra | Desde el 3.1, cada semana |
| **Enviar la consulta a la SIC** (modelo en `docs/proteccion-de-datos.md`) | Resolver la dirección, la transmisión y el registro de bases | En noviembre: tarda hasta 30 días hábiles |
| **Decidir la base de producción** | Que el formulario guarde de verdad | Al final del 3.3 |

---

## Sprint 3.1 · Supabase local y copias de seguridad

**Este sprint no cambia nada que vea un visitante.** Prepara el terreno: la
base local, el flujo de migraciones y la copia de seguridad que FixTrack Pro
no tiene.

### Parte A · Docker Desktop (tú)

1. Descárgalo de docker.com, la versión para **Mac con chip Apple**
2. Instálalo y ábrelo una vez: tiene que quedar la ballena en la barra de menú
3. En la terminal:

   ```sh
   docker --version
   docker run --rm hello-world
   ```

   El segundo comando descarga una imagen mínima y la ejecuta. Si imprime
   «Hello from Docker!», funciona.

> **Licencia:** Docker Desktop es gratis para empresas pequeñas según sus
> términos actuales. La documentación de Supabase recomienda OrbStack en Mac
> por ser más liviano, pero su uso comercial es de pago. Revisa los términos
> de cada uno al instalar.

> **Memoria:** Supabase local usa varios GB de RAM mientras corre. Apágalo
> con `pnpm supabase stop` cuando termines de trabajar.

### Parte B · Supabase en el repositorio (Claude Code)

La hace Claude Code con el prompt del sprint. Lo que tiene que quedar:

- La CLI de Supabase como dependencia de desarrollo del proyecto, con su
  versión fijada en `package.json`. Igual que Node en `.nvmrc`: todos los que
  trabajen en el proyecto usan la misma
- La carpeta `supabase/` con su configuración y la versión de Postgres fijada
- Un flujo de migraciones probado de punta a punta, con una migración vacía
  de prueba que luego se elimina
- Nada en el sitio cambia: `pnpm build` igual que antes y ninguna dependencia
  de ejecución nueva

### Parte C · Copia semanal de FixTrack Pro (tú)

Se hace con la misma CLI de Supabase y necesita Docker abierto.

1. En el panel de Supabase: **FixTrack Pro → Connect** → copia la
   **cadena de conexión directa**. Si tu red no tiene IPv6, usa la del
   **Session pooler**. Lleva la contraseña de la base: **nunca la pegues en un
   archivo del repositorio**
2. En la terminal, desde `~/Developer/innovawebb-web` (ahí está instalada la
   CLI):

   ```sh
   read -s FIXTRACK_DB_URL          # pega la cadena y pulsa Enter; no se ve
   DIR=~/Respaldos/fixtrack-pro/$(date +%Y-%m-%d)
   mkdir -p "$DIR"
   pnpm supabase db dump --remote="$FIXTRACK_DB_URL" -f "$DIR/roles.sql" --role-only
   pnpm supabase db dump --remote="$FIXTRACK_DB_URL" -f "$DIR/schema.sql"
   pnpm supabase db dump --remote="$FIXTRACK_DB_URL" -f "$DIR/data.sql" --use-copy --data-only
   unset FIXTRACK_DB_URL
   ls -lh "$DIR"
   ```

3. Los tres archivos tienen que pesar más de cero. `data.sql` es el que
   importa y crece con el tiempo

> **Por qué así:** `read -s` guarda la cadena en una variable sin mostrarla
> ni dejarla en el historial de la terminal, y `unset` la borra al terminar.
> La copia queda en `~/Respaldos`, **fuera de cualquier repositorio**:
> contiene datos personales de los clientes de TAELCO.

> **Una copia que nunca se restauró no es una copia: es una esperanza.**
> Una vez al mes, restaura la última en tu Supabase local (en el 3.2 vemos
> cómo). Es la única forma de saber que sirve.

### Verificación del sprint

**Cerrado el 06-11-2026.**

- [x] `docker run --rm hello-world` imprime el saludo
- [x] `pnpm supabase start` levanta todo y el panel local abre en
      `http://localhost:54323`
- [x] Una migración de prueba se crea, se aplica con `pnpm supabase db reset`
      y se ve en el panel local
- [x] `pnpm build` pasa igual que antes
- [x] Ninguna clave ni cadena de conexión quedó en Git: `git diff` no muestra
      nada parecido a una contraseña
- [x] Primera copia de FixTrack Pro en `~/Respaldos/fixtrack-pro/`, con los
      tres archivos con contenido

**Lo que se midió:**

| Qué | Resultado |
|---|---|
| CLI de Supabase | 3.0.0, fijada sin `^` |
| Postgres local | 17 (17.11). La base de producción tendrá que usar la misma versión mayor |
| Build en Vercel | 23 s con la CLI frente a 16 s sin ella: **+7 s**, dentro del límite de 30. Probablemente es la descarga del binario de Linux |
| Primera copia de FixTrack Pro | `data.sql` 1,7 MB · `schema.sql` 41 KB · `roles.sql` 358 B |

**Lo que hay que llevar al 3.2:** Supabase deja expuestas por la API, por
defecto, las tablas nuevas de `public` (`auto_expose_new_tables`), y la tabla
de prueba salió sin seguridad a nivel de fila. **La tabla de contactos tiene
que activarla en su propia migración.**

**Lo que se aprendió de paso:** FixTrack Pro se conecta a su base con la
contraseña de la base (`DATABASE_URL`). Restablecer esa contraseña en
Supabase sin cambiarla también en Vercel **tumba la plataforma**.

### Para tus apuntes

- Qué es un contenedor, con tus palabras, y por qué no se instala Postgres
  directamente en tu Mac
- Qué diferencia hay entre `supabase start` y `supabase db reset`
- Cuánto pesó la primera copia de FixTrack Pro
- Qué pasaría hoy si alguien borrara por error la tabla de órdenes de
  FixTrack Pro, y qué pasaría después de este sprint

---

## Autoevaluación

Al cerrar la fase, responde por escrito y sin mirar:

1. ¿Qué diferencia hay entre una base de datos y una hoja de cálculo, más allá
   de dónde se guardan los datos?
2. ¿Qué es una migración y por qué la estructura nunca se cambia a mano en
   producción?
3. ¿Por qué la clave secreta de Supabase nunca lleva `NEXT_PUBLIC_`?
4. ¿Qué hace la seguridad a nivel de fila cuando está activada sin reglas?
5. Si la base de datos se cae mientras alguien envía el formulario, ¿qué pasa
   con ese contacto? ¿Y si se cae el correo?
6. ¿Por qué el cotizador no tiene sus propios precios?
7. ¿Qué tienes que poder demostrar sobre la autorización de cada contacto, y
   por qué?
8. ¿Por qué el primer plan de pago debería ser el de FixTrack Pro?

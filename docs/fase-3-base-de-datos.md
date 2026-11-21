# Fase 3 · Que ningún contacto se pierda

**Estado:** 🚧 **retomada el 20 de noviembre de 2026**, tras la pausa del 12
de noviembre · iniciada el 6 de noviembre · sprint 3.1 cerrado · **sprint 3.2
cerrado el 20-11-2026** · sigue el 3.3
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
- [ ] **Nadie puede leer ni escribir la tabla de contactos desde el
      navegador.** Se prueba a propósito con la clave pública, en local y en
      producción, y la respuesta tiene que ser un **error de permisos**
      (`401`, `permission denied for table contacts`), no una lista vacía.
      Por qué el error es mejor que vacío: en el sprint 3.2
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

## Sprint 3.2 · La tabla de contactos y el cliente de servidor

**Este sprint no cambia nada que vea un visitante.** El formulario sigue
enviando solo el correo: conectarlo a la base es el 3.3. No se tocó
`actions.ts`, ni el formulario, ni ninguna página.

### Qué se construyó

- **La migración `create_contacts`**
  (`supabase/migrations/20261120234458_create_contacts.sql`): la tabla
  `public.contacts`, su índice, sus permisos y los comentarios de las
  columnas cuyo porqué no es obvio
- **`supabase/seed.sql`**: dos contactos de prueba («Prueba Local Uno» y
  «Prueba Local Dos», con correos `@example.com`) para que el panel local
  tenga algo que mostrar después de un `db reset`. Uno lleva los opcionales
  en `null`
- **`src/lib/supabase-server.ts`**: la función `insertContact`, que escribe
  una fila con `fetch` a la API REST. Sigue el mismo patrón que `resend.ts`:
  `server-only`, timeout, resultado con motivo de fallo y logs sin datos
  personales. Todavía no la importa nadie

La tabla, columna por columna:

| Columna | Tipo | Regla en la base |
|---|---|---|
| `id` | `uuid` | Clave primaria, la genera la base |
| `created_at` | `timestamptz` | La pone la base (`now()`) |
| `channel` | `text` | Solo `'formulario'` |
| `source_page` | `text` | Obligatoria, máximo 200 |
| `name` | `text` | No vacío, máximo 100 |
| `email` | `text` | No vacío, máximo 254, contiene `@` |
| `phone` | `text` | Opcional, máximo 40 |
| `company` | `text` | Opcional, máximo 120 |
| `service` | `text` | Opcional, máximo 60, **sin lista de valores** |
| `message` | `text` | No vacío, máximo 5.000 |
| `consent_at` | `timestamptz` | Obligatoria: cuándo aceptó la política |
| `policy_version` | `text` | Obligatoria, máximo 40: qué versión aceptó |

### Las decisiones y lo que se descartó

| Decisión | Alternativa descartada | Por qué |
|---|---|---|
| **`fetch` a la API REST** | El SDK `@supabase/supabase-js` | Solo se necesita un `POST`. El SDK es una dependencia nueva, con las suyas, que habría que mantener para una petición que cabe en unas 20 líneas; y `resend.ts` ya demostró el patrón. Si en la fase 4 llega el inicio de sesión, ahí el SDK sí se gana su sitio |
| **La base valida integridad, Zod valida negocio** | Repetir los mínimos (nombre ≥ 2, mensaje ≥ 20) en la base | Ver el apartado siguiente |
| **La lista de servicios fuera de la base** | Un `check (service in (...))` | Mismo principio: la lista vive en `src/content/contacto.ts`. Copiada en la base, añadir un servicio al sitio sin migrar haría que la base rechazara contactos reales |
| **Permisos explícitos en la migración** | Confiar en `auto_expose_new_tables` | Esa opción decide qué permisos recibe una tabla nueva, y puede cambiar en `config.toml` o en el proyecto de producción. La migración tiene que dejar la tabla segura por sí misma, se aplique donde se aplique |
| **Sin columna de IP** | Guardarla para detectar abusos | La política promete borrar la IP en 24 horas. Lo que no se guarda no hay que acordarse de borrarlo, y no hay ningún proceso que lo borre |

#### Integridad en la base, negocio en Zod

La base protege tres cosas: **nada vacío, nada gigante y un canal que
existe**. Lo demás —que un nombre tenga al menos 2 letras, que un mensaje
tenga al menos 20, qué servicios se ofrecen— son reglas de negocio, y viven
**solo** en `src/lib/contact-schema.ts`.

Por dos razones:

1. **Una regla escrita en dos sitios acaba distinta en los dos.** Si mañana
   el mínimo del mensaje baja a 10, se cambia Zod y la base sigue exigiendo
   20: la aplicación acepta un contacto y la base lo tira.
2. **Zod y Postgres no cuentan igual.** Zod cuenta unidades UTF-16 y
   `char_length` cuenta caracteres. Un emoji vale 2 para Zod y 1 para la
   base, así que un mensaje de 10 emojis pasa el mínimo de Zod (20) y no
   pasaría el de la base (10). En los **máximos** la diferencia juega a
   favor: la base nunca es más estricta que Zod, y nunca rechaza lo que la
   aplicación aceptó.

Es el mismo principio que la lista de servicios: **la base nunca debe
rechazar un contacto que la aplicación ya aceptó.** Si lo hiciera, en el 3.3
ese contacto solo quedaría en el correo.

#### Cómo se envía la clave secreta

Verificado en la documentación de Supabase
(<https://supabase.com/docs/guides/api/api-keys>, apartado «Known
limitations»): las claves nuevas se envían **solo en la cabecera `apikey`**,
no en `Authorization: Bearer`, porque no son JWT y cualquier cosa que intente
validarlas como JWT falla. Por eso `insertContact` no lleva `Authorization`,
a diferencia de `resend.ts`.

El mismo documento («Secret keys and elevated access») dice que la clave
secreta actúa con el rol `service_role`, que salta la seguridad a nivel de
fila, **pero no los permisos de la tabla**: sin `grant`, también
`service_role` recibe un error de permisos. La CLI local (3.0.0) acepta la
clave `sb_secret_`: no hizo falta la `service_role` antigua.

### Verificación del sprint

**Cerrado el 20-11-2026.**

- [x] `pnpm supabase db reset` aplica la migración y el seed sin errores
- [x] La tabla tiene RLS activado y ninguna política, y los permisos son los
      previstos (consultado en Postgres; ver abajo)
- [x] La clave pública no puede leer ni escribir: error de permisos
- [x] La clave secreta inserta (`201`) y la base rechaza lo que viola un
      check, nombrando la constraint
- [x] `pnpm build` pasa sin errores ni avisos, y el HTML de las 19 páginas
      pesa exactamente lo mismo que en `main`
- [x] `git diff main` no contiene ninguna clave ni cadena de conexión
- [x] **Mirarla en el panel local** (`http://localhost:54323` → Table
      Editor → `contacts`). Se ven **tres filas**: las dos del seed y
      «Prueba Curl», la del `POST` válido de la prueba 3a. Los opcionales
      vacíos aparecen como `NULL`, y **con el rol `anon` el panel da error
      de permisos**, lo mismo que respondió la API a la clave pública

**1 · `db reset`**

```text
Applying migration 20261120234458_create_contacts.sql...
Seeding data from supabase/seed.sql...
Finished supabase db reset on branch feat/tabla-contactos.
```

Y lo que quedó, consultado en Postgres:

```text
rls: true
policies: 0
postgres: DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE
service_role: INSERT, SELECT
filas: 2
```

`anon` y `authenticated` no aparecen: no tienen ningún permiso. `postgres`
es el dueño de la tabla, el rol con el que se aplican las migraciones.

**2 · Con la clave pública.** Los comandos, con las variables de
`.env.local` cargadas (`set -a && . ./.env.local && set +a`):

```sh
curl -s "$SUPABASE_URL/rest/v1/contacts?select=*" \
  -H "apikey: $SUPABASE_PUBLISHABLE_KEY"

curl -s -X POST "$SUPABASE_URL/rest/v1/contacts" \
  -H "apikey: $SUPABASE_PUBLISHABLE_KEY" \
  -H 'Content-Type: application/json' -H 'Prefer: return=minimal' \
  -d '{"channel":"formulario","source_page":"/contacto","name":"Prueba Curl","email":"curl@example.com","message":"Mensaje de prueba enviado con curl.","consent_at":"2026-11-20T18:00:00-05:00","policy_version":"2026-11-17"}'
```

a. `GET` → **`401`**:

```json
{"code":"42501","details":null,"hint":"Grant the required privileges to the current role with: GRANT SELECT ON public.contacts TO anon;","message":"permission denied for table contacts"}
```

b. `POST` de un contacto válido → **`401`**:

```json
{"code":"42501","details":null,"hint":"Grant the required privileges to the current role with: GRANT INSERT ON public.contacts TO anon;","message":"permission denied for table contacts"}
```

**No es una lista vacía: es un error de permisos, y eso es mejor.** Una
lista vacía significaría que la petición *llegó a la tabla* y RLS filtró las
filas. Es decir, `anon` tendría permiso sobre la tabla, y una sola política
mal escrita expondría los contactos. Además, una lista vacía es ambigua: no
se distingue de una tabla que todavía no tiene filas. El error dice que
`anon` no puede ni tocar la tabla, y que RLS sigue detrás por si alguien le
devuelve el permiso. Por eso el criterio de cierre 3 ya no dice «vacía».

**3 · Con la clave secreta.** Los mismos `POST`, con
`apikey: $SUPABASE_SECRET_KEY` y cambiando un campo cada vez (con `jq`):

a. Contacto válido → **`201`**, cuerpo vacío (por `return=minimal`).

b-i. Mensaje solo de espacios (`"     "`) → **`400`**:

```json
{"code":"23514","details":"Failing row contains (…, Prueba Curl, curl@example.com, null, null, null,      , …)","hint":null,"message":"new row for relation \"contacts\" violates check constraint \"contacts_message_not_blank\""}
```

b-ii. Mensaje de 5.001 caracteres → **`400`**:

```json
{"code":"23514","message":"new row for relation \"contacts\" violates check constraint \"contacts_message_length\""}
```

c. `channel` `'cotizador'` → **`400`**:

```json
{"code":"23514","message":"new row for relation \"contacts\" violates check constraint \"contacts_channel_valid\""}
```

Además, para comprobar el mínimo privilegio, `PATCH` y `DELETE` con la clave
secreta → **`403`**, `permission denied for table contacts`, con el
`hint` `GRANT UPDATE` y `GRANT DELETE ... TO service_role`. La clave que salta
RLS no puede ni modificar ni borrar.

> **Lo que enseñó la prueba b-i:** el campo `details` de un error repite **la
> fila entera**: nombre, correo y mensaje. Si `insertContact` registrara la
> respuesta completa, los logs de Vercel tendrían datos personales que la
> política no menciona. Por eso solo lee `code` (`23514`, `42501`…).

**`insertContact`, probada contra la base local** (con un script fuera del
repositorio, no queda en Git):

| Caso | Resultado | Log |
|---|---|---|
| Fila válida | `{ ok: true }` | — |
| Mensaje de espacios | `rejected`, 400 | `[supabase] 400 (rejected) — Postgres 23514` |
| Clave inválida | `auth`, 401 | `[supabase] 401 (auth) — Postgres 42501` |
| Base inalcanzable | `network` | `[supabase] Sin respuesta: error de red` |
| Sin `SUPABASE_URL` | `config` | `[supabase] Falta SUPABASE_URL o SUPABASE_SECRET_KEY…` |

**4 · Build.** Sin errores ni avisos. El tamaño se comparó con el HTML **sin
comprimir**, porque dos builds del mismo commit ya difieren en 1 a 12 bytes
con Brotli: los hashes de los archivos cambian en cada build y comprimen
distinto. Sin comprimir, las 19 páginas pesan exactamente lo mismo en `main`
y en esta rama, y `insertContact` no aparece en `.next/static` (no llega al
navegador).

**5 · Claves.** `git diff main` no contiene la clave secreta, ni la
pública, ni nada con forma de JWT, clave de Resend o cadena `postgres://`.

### Lo que hay que llevar al 3.3

- **Repetir la prueba de la clave pública contra producción.** En local, la
  raíz `GET /rest/v1/` respondió `200` a la clave pública, cuando la
  documentación dice que en un proyecto alojado solo la aceptan las secretas.
  El local no se comporta igual que producción, así que la prueba del
  criterio 3 en local no garantiza la de producción
- **Convertir `""` en `null` al armar la fila**, en la función que arma la
  fila y no en el esquema de Zod. Zod entrega `""` en teléfono, empresa y
  servicio cuando no se llenan; en la tabla «no lo dijo» tiene que ser
  `null` en todas las filas
- **Escribir los valores ya recortados.** Zod hace `trim()` y la base no: la
  fila tiene que salir de lo que Zod devuelve, no de lo que escribió el
  visitante
- **`policy_version` sale de una constante**, no escrita a mano en
  `actions.ts`. Hoy la versión es la fecha de vigencia de
  `src/content/privacidad.ts` en ISO: `'2026-11-17'`
- `source_page` necesita llegar desde el formulario: hoy el formulario solo
  vive en `/contacto`, pero el valor tiene que ser la ruta real

### Para tus apuntes

- Por qué la base acepta un nombre de una sola letra y la aplicación no, y
  por qué eso es correcto
- Qué diferencia hay entre el `401` de la clave pública y el `403` del
  `PATCH` con la clave secreta, si los dos dicen `permission denied`
- Qué habría que cambiar, y en cuántos sitios, para añadir un servicio nuevo
  al formulario. ¿Y para añadir el canal del cotizador?
- Por qué `insertContact` no registra el mensaje de error de Postgres

### Conceptos nuevos

#### Constraint check

Una **constraint** es una regla que la base hace cumplir en cada fila; un
`check` es una condición que tiene que ser verdadera. Esta tabla tiene
`contacts_message_length`:

```sql
constraint contacts_message_length check (char_length(message) <= 5000)
```

Si una fila no la cumple, la base no la guarda, venga de donde venga: la
aplicación, el panel, o alguien con la clave secreta y `curl`. Por eso cada
constraint tiene nombre legible: el error dice **cuál** falló
(`violates check constraint "contacts_message_length"`) en vez de un
`contacts_check3` que obliga a abrir la migración.

#### Índice

Un índice es como el índice de un libro: una lista aparte, ordenada, que
dice dónde está cada fila. Sin él, para darte los diez contactos más
recientes la base tiene que leer la tabla entera y ordenarla. Con
`contacts_created_at_idx`, ordenado por `created_at` descendente, los
primeros diez ya están al principio de la lista.

Con 2 filas no se nota; con 20.000 sí. Cuesta un poco en cada inserción
(hay que mantener la lista al día) y un poco de espacio. Por eso no se
indexan todas las columnas: solo las que se usan para buscar u ordenar.

#### `grant`, `revoke` y mínimo privilegio

`grant` da un permiso sobre la tabla a un rol; `revoke` se lo quita. Los
permisos son por operación: `select` (leer), `insert` (añadir), `update`
(cambiar), `delete` (borrar).

**Mínimo privilegio** es dar a cada uno solo lo que necesita hoy. El servidor
necesita añadir contactos y el panel, leerlos: `service_role` tiene `select` e
`insert` y nada más. Si mañana se filtra la clave secreta, quien la tenga
puede leer los contactos —que ya es grave— pero no borrarlos ni cambiarlos.
El 3.5 añadirá `update` cuando haga falta marcar el seguimiento.

La migración primero le quita todo a `service_role` y después le da los dos
permisos. Sin ese `revoke`, el `grant` no quitaría lo que
`auto_expose_new_tables` ya le hubiera dado.

#### RLS sin políticas y `revoke`: por qué las dos

Son **dos cerraduras distintas en dos puertas distintas**:

- **`revoke`** cierra la puerta de la tabla: el rol no puede hacer la
  operación. Es lo que dio el `401` a la clave pública
- **RLS sin políticas** cierra la puerta de cada fila: aunque el rol pueda
  consultar la tabla, no ve ninguna fila, porque ninguna política lo permite

Con una sola bastaría hoy. Con las dos, un error en una no expone nada. Si
alguien devuelve por error un `grant select ... to anon`, RLS sigue
devolviendo cero filas. Si alguien desactiva RLS, `anon` sigue sin permiso.
Y `service_role` salta RLS, pero no los `grant`: por eso es el `grant` el que
le impide borrar.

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

# Protección de datos personales · Guía de estudio

**Para qué existe este documento:** para que entiendas qué te exige la ley
colombiana cuando recoges datos de personas —en el sitio, en el cotizador y en
FixTrack Pro—, qué le falta a tu política actual y qué tienes que averiguar o
preguntar.

> ⚠️ **Esto no es asesoría legal.** Lo redactó Claude, que no es abogado, a
> partir de las normas oficiales y de fuentes citadas al final. Sirve para
> estudiar, ordenar las preguntas y hacer las averiguaciones tú mismo. Donde
> dice **«por confirmar»**, no hay que darlo por cierto hasta que lo confirme
> la SIC o un abogado.
>
> Escrito el 6 de noviembre de 2026. Las normas cambian: revisa las fuentes
> antes de actuar.

---

## 1 · Lo esencial en una página

- **Toda persona cuyos datos guardas tiene derechos** sobre ellos: saber qué
  tienes, corregirlo, pedir que lo borres y quejarse ante la autoridad.
- **Necesitas su autorización antes** de recoger sus datos, y tienes que
  **poder demostrar** que te la dio.
- **Tienes que publicar una política** que diga quién eres, qué haces con los
  datos, qué derechos tiene la persona y cómo ejercerlos.
- **La autoridad es la Superintendencia de Industria y Comercio (SIC).** Puede
  multar hasta **2.000 salarios mínimos mensuales**, suspender actividades y
  ordenar cierres.
- **Tus proveedores en la nube** (Vercel, Resend, Gmail, Supabase) procesan
  datos por encargo tuyo. Eso tiene reglas propias: ver la sección 8.
- **En FixTrack Pro cambias de papel:** ahí guardas datos de los clientes de
  otra empresa, y la responsable es ella. Eso exige un contrato: ver la
  sección 12.
- **Si contactas gente para vender**, hay horarios y canales permitidos: ver
  la sección 11.

---

## 2 · Las normas que lo rigen

| Norma | Qué regula | ¿Te aplica? |
|---|---|---|
| **Constitución, artículo 15** | El derecho de toda persona a conocer, actualizar y rectificar lo que se sabe de ella (*habeas data*) | Es la base de todo lo demás |
| **Ley 1581 de 2012** | El régimen general de protección de datos personales: principios, derechos, autorización, deberes y sanciones | **Sí. Es la principal** |
| **Decreto 1377 de 2013**, hoy compilado en el **Decreto 1074 de 2015**, capítulo 25 (artículos 2.2.2.25.x) | Cómo se cumple la ley: autorización, contenido de la política, aviso de privacidad, encargados, responsabilidad demostrada | **Sí** |
| **Decreto 886 de 2014**, modificado por el **Decreto 090 de 2018** (Decreto 1074, capítulo 26) | El Registro Nacional de Bases de Datos (RNBD) | Probablemente no: ver la sección 9 |
| **Circular Única de la SIC, Título V** | Instrucciones de la SIC: transferencias, registro de bases, incidentes | Sí, como guía de cumplimiento |
| **Circular Externa 005 de 2017 de la SIC** | La lista de países con «nivel adecuado» de protección para transferir datos | Sí: tus proveedores están en Estados Unidos |
| **Ley 2300 de 2023** («Dejen de fregar») | Horarios, canales y frecuencia para contactar consumidores con cobranza y publicidad | Por confirmar: ver la sección 11 |
| **Ley 1266 de 2008** | El *habeas data* financiero: centrales de riesgo, reportes de deudores | No, salvo que algún día reportes deudores |
| **Ley 1273 de 2009** | Delitos informáticos, entre ellos la violación de datos personales | Te protege y te obliga: usar datos ajenos sin permiso puede ser delito |
| **Ley 1755 de 2015** | El derecho de petición: cómo pedirle información o conceptos a una entidad | Es la vía para consultar a la SIC (sección 16) |

**Dónde leerlas completas:** la Secretaría del Senado y el Gestor Normativo de
Función Pública publican las leyes y decretos. La sede electrónica de la SIC
(sic.gov.co) publica las circulares, las guías y los conceptos.

---

## 3 · Las palabras que usa la ley

| Término | Qué significa | En tu caso |
|---|---|---|
| **Titular** | La persona a quien pertenecen los datos | Quien llena tu formulario |
| **Responsable** | Quien decide para qué y cómo se tratan los datos | **Tú**, en el sitio y el cotizador |
| **Encargado** | Quien trata los datos por cuenta del responsable, siguiendo sus instrucciones | Vercel, Resend, Gmail y Supabase frente a ti. **Tú**, en FixTrack Pro, frente a las empresas que lo usan |
| **Tratamiento** | Cualquier cosa que se hace con los datos: recoger, guardar, usar, enviar, borrar | Todo lo que hace el formulario |
| **Autorización** | El consentimiento previo, expreso e informado del titular | La casilla del formulario |
| **Transmisión** | Enviar datos a un **encargado** para que los procese por tu cuenta | Lo que probablemente pasa con tus proveedores |
| **Transferencia** | Enviar datos a **otro responsable**, que los usará para sus propios fines | Lo que tu política dice hoy, posiblemente mal: ver la sección 8 |
| **Dato sensible** | Salud, origen étnico, orientación política o sexual, religión, **datos biométricos**… | No los recoges en el sitio. En FixTrack Pro, la firma está por confirmar (sección 12) |
| **Política de tratamiento** | El documento completo con las reglas | Tu página `/privacidad` |
| **Aviso de privacidad** | La versión corta que se muestra donde se recogen los datos | El texto junto a la casilla del formulario |

---

## 4 · Los principios (Ley 1581, artículo 4)

Todo lo demás sale de aquí. Si dudas de algo, pregúntate cuál de estos
principios toca:

1. **Legalidad:** el tratamiento sigue la ley
2. **Finalidad:** los datos se usan para lo que se le dijo al titular, y para
   nada más
3. **Libertad:** solo con autorización previa, expresa e informada
4. **Veracidad o calidad:** datos completos, exactos y actualizados
5. **Transparencia:** el titular puede saber en cualquier momento qué datos
   suyos tienes
6. **Acceso y circulación restringida:** solo los ven quienes deben verlos
7. **Seguridad:** medidas técnicas y humanas para protegerlos
8. **Confidencialidad:** quien los maneja guarda reserva

---

## 5 · Qué debe contener la política

El artículo 2.2.2.25.3.1 del Decreto 1074 de 2015 exige seis puntos. Así está
tu política hoy:

| # | Lo que exige | Tu política | Qué hacer |
|---|---|---|---|
| 1 | **Nombre o razón social, domicilio, dirección, correo electrónico y teléfono** del responsable | Nombre, NIT, ciudad, correo y WhatsApp. **Falta la dirección** | ⚠️ **El punto más delicado.** Tu dirección es un domicilio particular. Pregúntale a la SIC si una persona natural puede cumplir sin publicarla (sección 16) |
| 2 | **Tratamiento y finalidad** | Dice para qué se usan (responder la solicitud) y cuánto se conservan | ⚠️ Desde la fase 3, ampliar: que se guardan en una base de datos y que el cotizador envía la cotización y hace seguimiento |
| 3 | **Derechos del titular** | Completo | ✅ |
| 4 | **Persona o área** que atiende peticiones, consultas y reclamos | Da el correo, pero no dice **quién** atiende | ⚠️ Nombrarla expresamente: «Las atiende David Mateo Vega Cortés, a través de…» |
| 5 | **Procedimiento** para ejercer los derechos | Canal, asunto y plazos de 10 y 15 días hábiles | ✅ Coincide con los artículos 14 y 15 de la Ley 1581 |
| 6 | **Fecha de entrada en vigencia** de la política y **período de vigencia de la base de datos** | Solo «Última actualización: 15 de octubre de 2026» | ⚠️ Añadir «Vigente desde» y cuánto tiempo existe la base de datos |

**Requisitos de forma:** por escrito, en lenguaje claro y al alcance de los
titulares. La tuya cumple: es una página pública, en tú y sin jerga.

---

## 6 · El aviso de privacidad

Es la versión corta que la persona ve **donde entrega sus datos**: junto a la
casilla del formulario y, en la fase 3, en el cotizador. Según el artículo
2.2.2.25.3.3, debe tener como mínimo:

1. Nombre del responsable y sus datos de contacto
2. Qué tratamiento se hará y para qué
3. Los derechos del titular
4. Cómo consultar la política completa (el enlace a `/privacidad`)

**Por averiguar:** si el texto actual junto a la casilla cumple los cuatro
puntos. Probablemente le faltan el nombre del responsable y los derechos. Se
corrige con un párrafo corto bajo la casilla.

**Una obligación que se olvida:** hay que **conservar el modelo** del aviso
mientras se traten los datos (artículo 2.2.2.25.3.4). En la práctica, Git ya
lo hace: cada versión del texto queda en el historial con su fecha.

---

## 7 · La autorización

Tiene que ser **previa** (antes de recoger los datos), **expresa** (una acción
de la persona, no un silencio) e **informada** (sabiendo para qué).

**Lo que ya cumples:**

- La casilla nunca viene marcada por defecto
- La política explica para qué se usan los datos

**Lo que falta: la prueba.** La Ley 1581 (artículo 17, literal b) obliga al
responsable a **solicitar y conservar copia de la autorización**. Hoy, cuando
alguien marca la casilla, no queda registro de que lo hizo.

**Cómo se resuelve:** en la fase 3, cada contacto guarda en la base la fecha,
la hora y la versión de la política que aceptó. **Por confirmar con la SIC o
un abogado:** si ese registro basta como prueba.

**Una autorización por cada finalidad.** Si algún día quieres mandar un
boletín o promociones, eso es una finalidad distinta y necesita **su propia
casilla**. Tu política ya lo promete: «No te vamos a inscribir en ninguna
lista de correos sin que lo autorices por separado».

---

## 8 · Transmisión y transferencia: tus proveedores en la nube

Es el punto técnico más importante para un negocio que trabaja en la nube.

**Transferencia:** envías datos a **otro responsable**, que los usará para sus
propios fines. Si va a otro país, la Ley 1581 (artículo 26) la **prohíbe**
salvo que ese país tenga un nivel adecuado de protección o aplique una
excepción.

**Transmisión:** envías datos a un **encargado** que los procesa **por tu
cuenta y siguiendo tus instrucciones**. Es lo que hacen Vercel, Resend, Gmail
y Supabase.

**Lo que dice el decreto** (artículo 2.2.2.25.5.1, numeral 2): las
transmisiones internacionales entre un responsable y un encargado **no
requieren informar al titular ni pedirle consentimiento cuando existe un
contrato** con el contenido del artículo 2.2.2.25.5.2. Ese contrato debe
fijar el alcance del tratamiento y las obligaciones del encargado: seguir tu
política, usar los datos solo para lo autorizado y guardar confidencialidad y
seguridad.

**Lo que significa para ti:**

1. Tu política hoy dice «autorizas esa **transferencia** internacional».
   Probablemente es una **transmisión**. Por confirmar.
2. Si es transmisión, lo que importa es tener **un contrato con cada
   proveedor**. Los cuatro publican términos y acuerdos de tratamiento de
   datos (los llaman *DPA*, *Data Processing Agreement*). **Por confirmar:**
   si aceptar esos acuerdos estándar cuenta como el contrato que exige el
   decreto.
3. **Estados Unidos aparece** en la lista de países con nivel adecuado de la
   Circular Externa 005 de 2017, según los análisis publicados sobre ella.
   Verifica la lista oficial en la SIC.
4. **Aunque no sea obligatorio informarlo, conviene seguir haciéndolo.** Tu
   política ya lo dice, y es coherente con el principio de transparencia.

**Tarea concreta:** descarga y guarda el DPA de Vercel, Resend, Google
Workspace o Gmail y Supabase. Anota en `docs/infraestructura.md` la región de
servidores de cada uno.

---

## 9 · El Registro Nacional de Bases de Datos (RNBD)

Según el artículo 2.2.2.26.1.2 del Decreto 1074, modificado por el Decreto 090
de 2018, deben inscribir sus bases de datos:

- **Sociedades y entidades sin ánimo de lucro con activos totales de más de
  100.000 UVT**
- **Personas jurídicas de naturaleza pública**

**Tu caso:** eres **persona natural**, no sociedad, y tus activos están muy
por debajo de ese umbral. Todo indica que **no estás obligado**. Por
confirmar con la SIC.

**Ojo:** el día que constituyas una S.A.S. —tu archivo de infraestructura ya
lo menciona como pendiente con el contador—, vuelve a revisar este punto.

---

## 10 · Responsabilidad demostrada y seguridad

**Responsabilidad demostrada** (artículos 2.2.2.25.6.1 y 2.2.2.25.6.2): si la
SIC te lo pide, tienes que **poder demostrar** que tomaste medidas apropiadas,
**proporcionales a tu tamaño** y al tipo de datos. Para un negocio de una
persona, eso no es un manual de cien páginas. Es tener por escrito:

- Quién atiende las solicitudes. Todo responsable debe designar una persona o
  área (artículo 2.2.2.25.4.4): **tú**
- Cómo se atienden y en qué plazos. Ya está en tu política
- Qué medidas de seguridad hay: HTTPS, claves fuera del código, seguridad a
  nivel de fila en la base, acceso restringido
- Qué haces si hay un incidente

**Incidentes de seguridad:** una filtración, un acceso indebido, una pérdida
de datos. Tu política dice que lo informarías a los afectados y a la
autoridad. **Por averiguar:** el procedimiento exacto de reporte a la SIC
cuando no estás inscrito en el RNBD.

**Buena noticia:** este repositorio ya es parte de tu evidencia. `AGENTS.md`
prohíbe claves en el código, `docs/` documenta las decisiones y Git fecha
cada cambio.

---

## 11 · Contactar clientes potenciales: la Ley 2300 de 2023

Importa porque la fase 3 incluye **seguimiento** de los contactos.

**Lo que establece la ley:**

| Regla | Detalle |
|---|---|
| **Canales** | Solo los que el consumidor autorice (artículo 2) |
| **Horario** | Lunes a viernes de 7:00 a. m. a 7:00 p. m.; sábados de 8:00 a. m. a 3:00 p. m. (artículo 3) |
| **Domingos y festivos** | Ningún contacto (artículo 3) |
| **Frecuencia** | No más de una vez en el mismo día, ni por varios canales en la misma semana (artículo 3) |
| **Publicidad** | Los mensajes y llamadas publicitarios, dentro de los mismos horarios (artículo 5) |
| **Excepción** | Enviar información **que el consumidor pidió** (artículo 8) |

**Por confirmar:** el artículo 1 dirige la ley a las entidades vigiladas por
la Superintendencia Financiera y a quienes hacen cobranza. El artículo 5, el
de publicidad, se ha leído como aplicable a cualquier empresa que envíe
mensajes comerciales. Pregúntalo.

**La práctica que te protege, aplique o no:** responde lo que te preguntan
cuando te lo preguntan (eso es la excepción del artículo 8). Haz el
seguimiento comercial dentro de esos horarios y por el canal que la persona
eligió. Y nunca escribas en domingo ni en festivo.

---

## 12 · FixTrack Pro: el riesgo más grande

En el sitio eres **responsable** de pocos datos: los contactos. En FixTrack
Pro eres **encargado** de muchos datos de terceros, todos los días: nombres,
teléfonos, correos y direcciones de los clientes de cada empresa que usa la
plataforma, fotos y firmas.

**Lo que eso implica:**

1. **La empresa que usa FixTrack Pro es la responsable.** Ella debe tener su
   política y la autorización de sus clientes. Tú procesas por su cuenta.
2. **Necesitas un contrato de transmisión** con cada empresa cliente, con el
   contenido del artículo 2.2.2.25.5.2. En un SaaS, esto suele ir en los
   **términos de uso** y un **acuerdo de tratamiento de datos** que la empresa
   acepta al contratar.
3. **Tus propios encargados** (Supabase, Vercel) pasan a ser
   **subencargados**: la cadena se tiene que poder explicar.
4. **La firma del cliente en pantalla:** por confirmar si una firma capturada
   en pantalla es un **dato biométrico**, o sea sensible, con reglas más
   estrictas.
5. **La copia de seguridad semanal** (fase 3, sprint 3.1) también es un deber
   de seguridad como encargado.

**Esta es la razón principal para pagar un abogado**, cuando haya
presupuesto: **antes de firmar con el primer cliente de pago de FixTrack
Pro**. Los términos de uso y el acuerdo de datos de un SaaS son un documento
que conviene que redacte o revise un profesional.

---

## 13 · Sanciones

Según la Ley 1581 (artículo 23), la SIC puede imponer:

- **Multas de hasta 2.000 salarios mínimos mensuales**
- **Suspensión** de las actividades relacionadas con el tratamiento
- **Cierre temporal** y, en los casos más graves con datos sensibles,
  **cierre definitivo**

Las multas se gradúan según el daño, el beneficio obtenido, la reincidencia y
la colaboración con la investigación. Un negocio que muestra buena fe —una
política publicada, las solicitudes atendidas, las medidas documentadas—
está en una posición muy distinta de uno que no hizo nada.

---

## 14 · Plan de acción

| # | Acción | Quién | Cuándo |
|---|---|---|---|
| 1 | ~~Enviar la consulta a la SIC (sección 16)~~ ✅ Radicada el 14-11-2026, n.º **26-484276**. Respuesta esperada hacia el 31-12-2026 | Tú | Hecho |
| 2 | Leer la Ley 1581 completa. Son unas 15 páginas y se lee en una tarde | Tú | Esta semana |
| 3 | Leer la «Guía para la implementación del principio de responsabilidad demostrada» de la SIC | Tú | Este mes |
| 4 | Descargar los acuerdos de tratamiento de datos de tus cuatro proveedores | Tú | Este mes |
| 5 | Preguntar en la Cámara de Comercio de Bucaramanga y en los consultorios jurídicos universitarios si hay asesoría gratuita para comerciantes | Tú | Este mes |
| 6 | Corregir la política: persona que atiende, vigencia, transmisión, base de datos | Claude Code, con tu revisión | Sprint 3.3, con las respuestas en mano |
| 7 | Corregir el aviso junto a la casilla del formulario | Claude Code | Sprint 3.3 |
| 8 | Términos de uso y acuerdo de datos de FixTrack Pro | Abogado | Antes del primer cliente de pago |

---

## 15 · Cómo averiguarlo tú mismo

**Sí puedes.** Ninguna ley exige que una política la redacte un abogado, y
la responsabilidad legal es tuya de todas formas. Estas fuentes tienen
autoridad:

1. **La SIC** (sic.gov.co): la sección de protección de datos personales
   tiene las guías, los conceptos y las circulares. **Sus conceptos responden
   preguntas como las tuyas**: busca en su buscador de conceptos antes de
   enviar la consulta, porque puede que alguien ya la haya hecho.
2. **El texto de las normas**: en la Secretaría del Senado o en el Gestor
   Normativo de Función Pública. Lee siempre la norma, no un resumen.
3. **La Cámara de Comercio de Bucaramanga**: pregunta si tienen asesoría
   jurídica o talleres gratuitos sobre protección de datos para comerciantes.
4. **Los consultorios jurídicos universitarios** de Bucaramanga: son
   gratuitos, aunque no todos atienden temas de empresa. Pregunta antes.

**El límite:** sin abogado, interpretas tú, y si te equivocas nadie te avisa.
Por eso: **norma primero, concepto de la SIC segundo, opiniones de internet
nunca**. Y anota en este documento qué averiguaste, dónde y cuándo.

---

## 16 · Modelo de consulta a la SIC

Es un derecho de petición en modalidad de consulta (Ley 1755 de 2015). Se
radica gratis por la sede electrónica de la SIC. El plazo para responder
consultas es de hasta **30 días hábiles**.

Completa lo que está entre corchetes. Usa el correo para las notificaciones:
**no hace falta dar tu dirección**.

```text
Señores
Superintendencia de Industria y Comercio
Delegatura para la Protección de Datos Personales

Asunto: Consulta sobre obligaciones de una persona natural como responsable
del tratamiento de datos personales

[Nombre completo], identificado con cédula de ciudadanía [número], persona
natural comerciante con nombre comercial InnovaWebb, en ejercicio del
derecho de petición (artículo 23 de la Constitución y Ley 1755 de 2015),
respetuosamente formulo la siguiente consulta.

Contexto: soy una persona natural que desarrolla software y sitios web. A
través de mi sitio web recojo datos de contacto (nombre, correo, teléfono y
mensaje) de personas interesadas en mis servicios, con su autorización
previa. Trabajo desde mi domicilio particular. Uso proveedores de servicios en
la nube con servidores en Estados Unidos para alojar el sitio, enviar correos
y almacenar los datos.

Preguntas:

1. El artículo 2.2.2.25.3.1 del Decreto 1074 de 2015 exige que la política de
   tratamiento incluya el domicilio y la dirección del responsable. Cuando el
   responsable es una persona natural que trabaja desde su vivienda, ¿está
   obligada a publicar la dirección de su residencia, o cumple indicando la
   ciudad de domicilio, un correo electrónico y un teléfono de contacto?

2. Cuando los datos se alojan en proveedores de servicios en la nube que los
   procesan por cuenta del responsable (alojamiento web, envío de correos y
   base de datos), ¿se trata de una transmisión internacional en los términos
   del artículo 2.2.2.25.5.1 del Decreto 1074 de 2015? En ese caso, ¿la
   aceptación de los acuerdos estándar de tratamiento de datos de esos
   proveedores cumple el requisito del contrato del artículo 2.2.2.25.5.2?

3. ¿Una persona natural está obligada a inscribir sus bases de datos en el
   Registro Nacional de Bases de Datos, considerando lo dispuesto en el
   Decreto 090 de 2018?

4. ¿Es prueba suficiente de la autorización, en los términos del literal b
   del artículo 17 de la Ley 1581 de 2012, un registro electrónico que guarda
   la fecha y hora en que el titular marcó la casilla de autorización y la
   versión de la política que aceptó?

5. Como encargado del tratamiento de datos de terceros en una plataforma de
   software que ofrezco a otras empresas, ¿la firma manuscrita que el cliente
   final realiza en la pantalla de un dispositivo móvil se considera un dato
   biométrico y, por tanto, un dato sensible?

Recibo notificaciones en el correo electrónico [tu correo].

Atentamente,

[Nombre completo]
C.C. [número]
```

---

## 17 · Preguntas para el abogado (cuando haya presupuesto)

Llévalas por escrito; una consulta verbal debería bastar. Según las tarifas de
referencia de CONALBOS para 2026, una consulta verbal cuesta alrededor de
medio salario mínimo (unos $875.000), aunque los honorarios varían.

1. ¿Mi política cumple el contenido mínimo? ¿Qué cambiarías?
2. Con lo que respondió la SIC sobre la dirección, ¿cómo lo redactamos?
3. ¿Es transmisión o transferencia? ¿Bastan los DPA de los proveedores?
4. ¿El registro de fecha, hora y versión basta como prueba de la autorización?
5. ¿Me aplica la Ley 2300 en el seguimiento comercial?
6. **FixTrack Pro:** ¿qué deben decir los términos de uso y el acuerdo de
   tratamiento con cada empresa cliente? ¿La firma en pantalla es un dato
   biométrico?
7. ¿Qué cambia si me constituyo como S.A.S.?

---

## 18 · Registro de averiguaciones

### 14-11-2026 · Consulta jurídica a la SIC

- **Radicado:** 26-484276
- **Canal:** formulario PQRSFD de la sede electrónica (`servicioslinea.sic.gov.co/servilinea/pqrsf/`), opción «Otras solicitudes → Consulta jurídica»
- **Adjunto:** `Consulta_SIC_David_Mateo_Vega_Cortes.pdf`, la versión completa en formato de carta
- **Plazo:** 30 días hábiles. Contando desde el 17-11-2026 (el 16-11 fue festivo), vence hacia el **31-12-2026**. La SIC puede ampliarlo si avisa antes del vencimiento
- **Seguimiento:** con el número de radicado, en la sede electrónica o en las líneas (601) 592 0400 y 01 8000 910165

**Preguntas enviadas** (versión recortada de la sección 16):

1. ¿Una persona natural que trabaja desde su vivienda debe publicar la dirección de su residencia en la política?
2. ¿Aceptar los DPA estándar de los proveedores en la nube cumple el contrato de transmisión del artículo 2.2.2.25.5.2? ¿O hacen falta cláusulas como las de la Circular Externa 003 de 2025?
3. ¿Basta un registro de fecha, hora y versión de la política como prueba de la autorización?
4. ¿La firma en pantalla de FixTrack Pro, guardada como imagen, es un dato biométrico y sensible?

**La pregunta del RNBD se quitó:** el Decreto 090 de 2018 la responde casi por completo (sección 9).

**Respuesta de la SIC:** _pendiente_

### 14-11-2026 · Lo que ya se averiguó

- **El concepto SIC 23-394496 (octubre de 2023)** trata al proveedor de nube como **encargado** y al envío de datos hacia él como una **transmisión**. Recomienda un contrato con el alcance del tratamiento, las actividades del encargado y sus obligaciones. Esto responde en buena parte la duda de la sección 8: tu política debería hablar de **transmisión**, no de transferencia
- **La Circular Externa 003 de 2025 de la SIC** (19-12-2025) trae cláusulas modelo de responsable a encargado para transmisiones internacionales. **Son voluntarias.** Sirven como lista para comparar los DPA de Vercel, Resend, Google y Supabase
- **Los conceptos de la SIC no son obligatorios.** La SIC, citando la Sentencia C-542 de 2005 de la Corte Constitucional, aclara que sus conceptos son orientación y no una interpretación con fuerza de ley. Igual muestran buena fe y son la mejor referencia disponible sin abogado

---

## Fuentes

- Ley 1581 de 2012 y Decreto 1074 de 2015, capítulos 25 y 26 (texto
  compilado): Normativa Colpensiones,
  `normativa.colpensiones.gov.co/colpensiones/docs/decreto_1074_2015_pr026.htm`
- Decreto 1377 de 2013, texto original: Rama Judicial, Sistema de Información
  Normativa
- Ley 2300 de 2023: Normativa Colpensiones,
  `normativa.colpensiones.gov.co/colpens/compilacion/docs/ley_2300_2023.htm`
- Circular Externa 005 de 2017 de la SIC, análisis de Holland & Knight
  (25-08-2017): `hklaw.com/en/insights/publications/2017/08/cambios-en-la-transferencia-de-datos-personales-a`
- Tarifas de referencia CONALBOS 2026: `cuantomecuesta.com/co/abogado/`
- Superintendencia de Industria y Comercio: `sic.gov.co`, sección de
  protección de datos personales
- Guía del formulario PQRSFD de la SIC (febrero de 2026):
  `servicioslinea.sic.gov.co/servilinea/documentos/manuales/GuiaPQRSF.pdf`
- Concepto SIC 23-394496 sobre datos en la nube, publicado por GyD Consulting:
  `gydconsulting.com/como-gestionar-datos-en-la-nube-concepto-sic-n-23-394496/`
- Circular Externa 003 de 2025 de la SIC, análisis de Cuatrecasas (febrero de 2026):
  `cuatrecasas.com/resources/circular-698654caf0ce8430094773.pdf`
- Naturaleza de los conceptos de la SIC, concepto 25-167843:
  `sedeelectronica.sic.gov.co/sites/default/files/publicaciones/Concepto%2025-167843.pdf`

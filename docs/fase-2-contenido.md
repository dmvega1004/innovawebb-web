# Fase 2 · Que te encuentren

**Estado:** ✅ **cerrada el 12 de noviembre de 2026** · iniciada el 16 de
octubre de 2026 · las seis condiciones de cierre se cumplen desde el 3 de
noviembre y el sprint 2.9 se hizo el 12. Falta solo la autoevaluación, que es
tuya (al final del documento)
**Objetivo:** que alguien en Santander que necesita lo que vendes **encuentre
InnovaWebb en Google** sin que tú le hayas escrito primero.

---

## Por qué esta fase y no otra

Al cerrar la fase 1 tienes un sitio técnicamente impecable: nueve páginas, 97
de mínimo en Lighthouse, 100 en accesibilidad, sitemap, metadatos y tarjetas
para compartir.

Y **cero visitas**.

Un sitio que nadie encuentra es un folleto caro. La fase 1 construyó el
escaparate; la fase 2 pone el escaparate en una calle por la que pasa gente.

> **La diferencia que ordena toda la fase:** la fase 1 se medía con Lighthouse,
> que es un laboratorio y responde «¿está bien construido?». La fase 2 se mide
> con Search Console, que es el mundo real y responde «¿alguien lo ve?».
> Son preguntas distintas y la primera no implica la segunda.

---

## Criterio de cierre

La fase termina cuando se cumplen estas seis condiciones:

- [x] **Google Search Console** verificado para `innovawebb.com`, con el sitemap
      enviado y aceptado
- [x] **Todas las páginas del sitemap indexadas**, comprobado en el informe de
      cobertura. El número crece con la fase: eran 10 al enviarlo, 11 al cerrar
      el 2.5, **13 desde el 2.6** (el listado del blog y el primer artículo) y
      **16 desde el 2.8** (los cuatro artículos).
      Lo que se exige es que no quede ninguna fuera, no una cifra fija
      — **16 de 16, verificado el 03-11-2026.** El informe de Páginas seguía
      congelado en el 22-10 y mostraba 11; las cinco que faltaban
      (`/casos/conta`, `/productos/fixtrack-pro` y los tres artículos con URL
      del 26-10) se comprobaron una por una con **Inspección de URLs**, que
      consulta el estado del día: las cinco dicen «La URL está en Google».
      Las 8 «sin indexar» del informe no son páginas del sitemap: 3
      redirecciones (`www` y `http`), el RSS y 2 URL de WordPress del dueño
      anterior del dominio. Esas no se indexan nunca, y está bien
- [x] **Perfil de Google Business publicado y verificado**, configurado como
      negocio de área de servicio (sin dirección pública)
- [x] **Datos estructurados** de organización y negocio local, validados sin
      errores en la herramienta de Google
- [x] **El blog funcionando** con al menos **cuatro artículos publicados**
      — infraestructura lista en el 2.6. Publicados: 4 de 4, los dos
      últimos el 26-10-2026
- [x] **Modo oscuro** implementado, con contraste verificado en ambos temas

### Lo que deliberadamente NO es criterio de cierre

**Posiciones en Google ni número de visitas.**

No porque no importen, sino porque **no dependen de ti en el plazo de una
fase**. Un dominio registrado hace dos semanas no compite todavía; el
posicionamiento tarda meses y depende de factores que no controlas.

Poner «aparecer primero en Google» como criterio de cierre sería repetir el
error del LCP de la fase 1: fijar un número antes de entender el terreno, y
después tener que moverlo.

Lo que sí controlas es **estar correctamente presentado y medido**. Eso es lo
que se exige aquí.

### Nota sobre los datos de campo

Al cerrar la fase 1 quedó escrito que el criterio de rendimiento pasaría a los
datos de campo de Core Web Vitals, vía Search Console.

**Se mantiene como herramienta de observación, no como condición de cierre.**
Los datos de campo vienen de CrUX, que necesita un mínimo de visitantes reales
para reportar. Con el tráfico actual es probable que el informe aparezca vacío
durante meses. Exigir un dato que puede no existir no es un criterio: es una
trampa.

---

## Los sprints

| Sprint | Qué se construye | Qué aprendes | Estado |
|---|---|---|---|
| **2.1** | Search Console y Google Business Profile | Indexación, verificación de dominio, SEO local | ✅ |
| **2.2** | Modo oscuro | Tokens por tema, `prefers-color-scheme`, contraste doble | ✅ |
| **2.3** | Botón de WhatsApp | Medir sin analítica, contraste de controles, coste en KB | ✅ |
| **2.4** | Datos estructurados (JSON-LD) | Schema.org, cómo lee Google una página, la ventana TCP | ✅ |
| **2.5** | Páginas de intención comercial local | Intención de búsqueda, canibalización, enlazado interno | ✅ |
| **2.6** | Infraestructura del blog en MDX | MDX, rutas dinámicas con contenido, RSS | ✅ |
| **2.7** | Actualización de servicios y precios | Posicionamiento de precio, producto contra producto | ✅ |
| **2.7b** | Lista de adicionales con precio | Piso contra precio, margen de reutilización | ✅ |
| **2.8** | Los primeros cuatro artículos | Escribir para buscadores sin escribir para robots | ✅ |
| **2.9** | Medición y cierre | Leer Search Console, decidir con datos | ✅ |

<!-- El 2.3 se insertó sobre la marcha el 17-10-2026 y esta tabla no se
     actualizó hasta el día 18, así que durante un sprint el plan y la
     realidad dijeron números distintos. Queda anotado: un plan que no se
     corrige cuando el trabajo cambia deja de ser un plan y pasa a ser un
     recuerdo.

     El 2.7 se insertó el 19-10-2026 y esta vez la tabla se corrigió el
     mismo día. Los artículos pasaron a 2.8 y el cierre a 2.9.

     El 2.7b se insertó el 27-10-2026 como continuación del 2.7. Se llama
     «b» para no renumerar el 2.9, que ya aparece citado como el sprint de
     cierre. -->

### Por qué los precios entraron antes de los artículos

El 2.7 no estaba en el plan. Salió de comparar el catálogo con el de una
agencia que publica sus precios, y el hallazgo no fue el que se esperaba:
el problema no era que los precios fueran altos, sino que `/servicios`
**publicaba un precio de desarrollo a medida sin decir en ninguna parte que
era a medida**. El cliente lo comparaba con sitios en plantilla porque nada
en la página le daba un motivo para compararlo con otra cosa.

Va **antes** de escribir los cuatro artículos por una razón de orden:
los artículos enlazan a `/servicios`, y `/servicios` es donde la visita se
convierte en mensaje. **Primero el destino, después el tráfico que lo
alimenta** — escribir contenido que atrae antes de arreglar el contenido
que convierte es llevar gente a una página que todavía no hace su trabajo.

### Por qué el botón de WhatsApp entró en medio

No estaba en el plan original. Se añadió al descubrir que el sitio aplicaba a
sus clientes una lección que no se aplicaba a sí mismo: el caso de TAELCO
cuenta que en ese mercado la gente escribe por WhatsApp y no usa el carrito,
y el propio sitio solo ofrecía un formulario con 24 horas de respuesta.

Se colocó **después del modo oscuro y antes de crear páginas nuevas** por la
misma razón que el tema: así nace consciente de los dos modos en vez de
tener que adaptarse después.

### Por qué este orden

**2.1 primero porque tiene reloj.** Entre que envías el sitemap y Google
indexa pasan días o semanas. Cuanto antes arranque ese proceso, más datos
tendrás al final de la fase para decidir.

**2.2 antes que las páginas nuevas.** El modo oscuro toca el estilo de todo el
sitio. Implementarlo con nueve páginas es trabajo acotado; implementarlo
después de añadir páginas de servicio y artículos significa verificar el
contraste en el doble de superficie. **Primero el sistema, luego lo que se
construye sobre él** — es la misma lógica por la que en la fase 1 el sistema de
diseño fue el sprint 1.2 y no el 1.6.

**2.4 antes que el contenido** por la misma razón: los datos estructurados son
un patrón que las páginas nuevas van a heredar. Y se cumplió: el artículo del
blog nació con su `BlogPosting` sin tener que añadírselo después.

---

## Conceptos de la fase

### Indexado no es posicionado

Son dos cosas distintas y confundirlas lleva a diagnósticos equivocados.

- **Indexado**: Google conoce tu página y la tiene en su base de datos. Es
  binario: está o no está. Lo compruebas en Search Console.
- **Posicionado**: Google decide mostrarla, y en qué puesto, cuando alguien
  busca algo. Es gradual y compite con todos los demás.

Si no estás indexado, no hay nada que discutir sobre posiciones. Por eso la
fase empieza por ahí.

### Negocio de área de servicio

Google Business Profile está pensado para negocios con local: una tienda, un
consultorio, un restaurante. Pide una dirección y la publica en el mapa.

Tú trabajas desde un domicilio particular, y **esa dirección no se publica
nunca**. Google contempla este caso: los **negocios de área de servicio**
declaran las zonas donde atienden y mantienen la dirección oculta.

Es la configuración correcta para ti, y hay que elegirla **al crear el perfil**.
Cambiarla después es más engorroso.

### Datos estructurados

Una página web le dice al navegador cómo pintar el contenido, pero no le dice
a Google **qué significa**. Para un buscador, «InnovaWebb» es una palabra; no
sabe que es el nombre de una empresa, ni dónde opera, ni qué vende.

Los datos estructurados son un bloque de datos en formato JSON-LD, invisible
para el visitante, que declara eso de forma explícita: esto es una
organización, se llama así, atiende en esta zona, estos son sus servicios.

No garantizan mejor posición. Lo que hacen es eliminar ambigüedad, y permiten
que Google muestre resultados enriquecidos.

### Intención de búsqueda

Quien escribe «qué es Next.js» y quien escribe «desarrollo web Bucaramanga
precio» no quieren lo mismo. El primero aprende; el segundo compra.

**Una página solo posiciona si responde a la intención de quien busca.** Un
artículo técnico excelente no va a traerte clientes si tus clientes no buscan
eso. Y una página comercial no va a posicionar para una búsqueda informativa.

Esta distinción decide qué se escribe en el sprint 2.5 y qué en el 2.7, y es la
razón por la que el blog y las páginas de servicio son cosas separadas.

### Canibalización

Si dos páginas tuyas compiten por la misma búsqueda, Google no sabe cuál
mostrar y ninguna de las dos posiciona bien. Es un error común al crear páginas
por ciudad: terminas con cinco páginas casi idénticas peleando entre sí.

La regla: **una intención, una página.** Si no puedes explicar en una frase qué
busca alguien que debería llegar a esa página y no a otra, esa página no debe
existir.

---

## Lo que hace falta de tu parte

| Qué | Para qué | Cuándo |
|---|---|---|
| **Zona de cobertura real**: ¿solo Bucaramanga y su área metropolitana, todo Santander, toda Colombia? | Configurar el área de servicio en Google Business | Sprint 2.1 |
| **Horario de atención** | Perfil de Google Business | Sprint 2.1 |
| **Acceso a Search Console** con la cuenta de InnovaWebb | Verificar el dominio | Sprint 2.1 |
| **Qué te preguntan los clientes** antes de contratar, con sus palabras | Páginas de intención comercial y preguntas frecuentes | Sprint 2.5 ✅ |
| **Tu tarifa por hora**, calculada con tus tiempos reales | Lista de adicionales con precio, y cualquier cotizador futuro | Sprint 2.7 ✅ |
| **Tus apuntes de `docs/apuntes/`** | Materia prima de los artículos | Sprint 2.8 |
| **Logo en formato cuadrado** y una imagen de portada | Perfil de Google Business | Sprint 2.1 |

### Sobre los artículos

Te comprometiste a **dos a cuatro al mes**. Es un ritmo ambicioso para alguien
que además desarrolla, y la mayoría de los blogs de agencia mueren en el cuarto
artículo.

La forma de que sea sostenible: **no empezar de cero cada vez**. Ya escribes.
`docs/apuntes/` tiene tu diario de aprendizaje y `docs/casos/` las notas
internas de cada proyecto. De ahí salen artículos con una reescritura, no con
una investigación.

> **Regla:** un artículo que no salga de algo que ya hiciste probablemente no
> deberías escribirlo. No tienes tiempo de investigar temas ajenos, y lo que te
> diferencia es justamente que escribes sobre lo que construiste.

---

## Pendientes heredados de la fase 1

- [x] **Brochure**: página 3 dice «por encima de 90», debe decir 97. El
      documento trata de usted mientras el sitio tutea. Y le falta el caso
      web de CONTA y TAELCO. **Resuelto con el v3 (06-11-2026)**: todo en tú,
      sin «sin IVA», con los adicionales y los casos de TAELCO y CONTA. Su
      fuente HTML quedó en `INNOVAWEBB_documentos_marca/brochure-fuente/`
- [ ] **Política de privacidad**: revisión por un abogado **antes de la fase 3**.
      Replanteado el 06-11-2026: sin presupuesto para abogado por ahora, la
      revisión se hace con fuentes oficiales y una consulta a la SIC
      (`docs/proteccion-de-datos.md`). Ya no bloquea el arranque de la fase 3:
      bloquea que el formulario guarde datos en producción (sprint 3.3)
- [ ] **Imágenes de Open Graph por caso**: hoy las nueve páginas comparten la
      misma tarjeta. `opengraph-image.tsx` dentro de `casos/[slug]` permitiría
      una por caso
- [ ] **Retrato de David** para el bloque firmado de `/nosotros`. El diseño ya
      lo admite sin rediseñar
- [ ] **Autorización del socio y del desarrollador** para publicar sus nombres
      en `/nosotros`

### Abierto en esta fase

- [x] **Margen de FixTrack Pro contra el umbral TCP.** Resuelto el 26-10-2026.
      Historia completa, porque la hipótesis de partida era falsa:

      | Momento | Tamaño | Margen |
      |---|---|---|
      | Tras añadir «Blog» al menú | 14.593 B | 7 B |
      | **Tras el recorte** | **14.307 B** | **293 B** |

      La sospecha era que el logo duplicado para el cambio de tema costaba
      caro. Se midió y no: **quitar el logo entero ahorraba 195 bytes**, y
      todas las alternativas con `<picture>` salían peor. Brotli comprime
      casi gratis el texto repetido, así que dos `<Image>` casi idénticos
      cuestan poco más que uno.

      El coste real estaba en `sizes="240px"` de las tres capturas verticales:
      hacía que `next/image` generara **15 anchos distintos, de 32 a 3840 px**,
      cada uno con su hash. Quince URL únicas, que es justo lo que Brotli no
      puede comprimir. Darles el ancho al que se ven de verdad y quitar
      `sizes` ahorró **286 bytes**, más que borrar el logo.

      El coste aceptado: en pantallas 3x las capturas se sirven a 640 px en
      vez de 720, o sea 2,67× su tamaño visible en lugar de 3×.

      > **La lección:** la intuición sobre tamaño comprimido no sirve. No
      > cuesta lo que se repite, cuesta lo que es único. Mide antes de
      > optimizar.
- [x] **Tarifa por hora sin definir.** Calculada y fijada en $50.000 COP el
      26-10-2026. Esto desbloquea el futuro cotizador y la lista de adicionales.
- [x] **Instagram** (`innova.webb`): la descripción del perfil sigue siendo la
      anterior al sitio. **Actualizado el 03-11-2026**, junto con Facebook:
      biografía, categoría y enlaces

---

## Candidato para la fase 3 · cotizador en línea

Salió al comparar el mercado en el 2.7: una agencia de Bogotá mantiene un
**cotizador propio en un subdominio**, donde el visitante arma su proyecto
marcando opciones y ve el total al instante, sin registrarse. Los datos se
piden solo al enviar la cotización.

**Por qué tiene sentido construirlo.** Hace tres cosas a la vez: filtra al
visitante que no tiene presupuesto antes de que te cueste una reunión, captura
el contacto en el momento de máxima intención, y hace que el precio se lea como
el resultado de un sistema en lugar de la opinión de un vendedor. Y hay un
cuarto efecto que solo aplica a InnovaWebb: **vendes desarrollo a medida, así
que un cotizador que funciona bien es la demostración del producto**, no una
página más.

**Por qué todavía no.** Un cotizador con tres opciones devuelve uno de los tres
números que ya están publicados en `/servicios`: no aporta nada. Su valor está
entero en los adicionales. **El orden obligado es tarifa → adicionales →
cotizador.**

**Desbloqueado desde el 2.7b (27-10-2026).** La tarifa está fijada y los seis
adicionales de desarrollo web ya están publicados con precio en `/servicios`.
Ya no falta nada para construirlo, pero sigue siendo de la fase 3: esta fase es
que te encuentren, y un cotizador es una herramienta de venta, no de
visibilidad.

**Dos decisiones de diseño que ya se pueden anotar:**

- **Va en su propia página**, no dentro de `/desarrollo-web-bucaramanga`. Esa
  página responde *cómo es trabajar con nosotros*; un cotizador responde *cuánto
  cuesta*, que es la intención de `/servicios`. Meterlo ahí es exactamente la
  canibalización contra la que avisa esta fase: una intención, una página.
- **Es el primer componente del sitio que necesita estado interactivo de
  verdad**, o sea un cuarto `"use client"` y JavaScript real en el navegador.
  Hasta hoy el sitio ha conseguido 97+ en Lighthouse precisamente por no
  tenerlo. En una página propia el coste está acotado y es aceptable; inyectado
  en una página existente, no.

---

## Sprint 2.1 · Search Console y Google Business Profile

**Este sprint casi no tiene código.** Es trabajo tuyo en dos paneles web, y eso
es intencional: de nada sirve escribir más páginas si Google no sabe que
existen las que ya tienes.

Son dos partes independientes. La A no tiene ninguna contrapartida; la B exige
una decisión tuya antes de empezar.

---

### Parte A · Google Search Console

Search Console es el panel donde Google te dice qué sabe de tu sitio: qué
páginas indexó, cuáles no y por qué, qué búsquedas te muestran y qué errores
encuentra. Es gratis y es la única fuente fiable sobre tu presencia en Google.

#### A1 · Crear la propiedad

1. Entra a `search.google.com/search-console` con `innovawebb.info@gmail.com`
2. **Add property**
3. Elige **Domain**, no «URL prefix»

> **Por qué «Domain» y no «URL prefix»:** la propiedad de dominio cubre `http`
> y `https`, con y sin `www`, y todos los subdominios, en una sola propiedad.
> La de prefijo solo cubre exactamente la URL que escribas, así que
> `innovawebb.com` y `www.innovawebb.com` serían dos propiedades distintas con
> datos separados. Se verifica por DNS, que es justo lo que sabes hacer.

4. Escribe `innovawebb.com`

#### A2 · Verificar por DNS

Google te da un registro TXT del tipo
`google-site-verification=xxxxxxxxxxxx`.

En Porkbun, en `innovawebb.com`:

| Campo | Valor |
|---|---|
| Tipo | TXT |
| Host | *(vacío — la raíz del dominio)* |
| Value | `google-site-verification=…` tal cual te lo dé Google |

Es el mismo procedimiento que ya hiciste dos veces: para verificar el dominio
en Resend y para la recuperación de la cuenta de Vercel.

Espera unos minutos y comprueba desde tu terminal antes de darle a verificar:

```bash
dig +short TXT innovawebb.com
```

Debe aparecer entre las líneas. Entonces vuelve a Google y pulsa **Verify**.

#### A3 · Enviar el sitemap

1. Menú lateral → **Sitemaps**
2. Escribe `sitemap.xml` en el campo
3. **Submit**

Debe quedar en estado *Success* y detectar **10 URLs**. Si dice otro número,
algo no cuadra con lo que construimos en el sprint 1.8.

#### A4 · Pedir indexación de las páginas clave

La indexación automática tarda. Puedes acelerarla pidiéndola a mano para las
páginas que más te importan.

En la barra superior (**Inspect any URL**), una por una:

```
https://innovawebb.com
https://innovawebb.com/servicios
https://innovawebb.com/contacto
```

Para cada una: pega la URL → espera el análisis → **Request indexing**.

No lo hagas con las nueve. Google limita las peticiones diarias y el resto se
indexa solo a partir del sitemap.

#### A5 · Qué revisar después, y cuándo

**No esperes datos mañana.** Search Console tarda días en poblar los informes.

| Cuándo | Qué mirar |
|---|---|
| A las 48 horas | Que el sitemap siga en *Success* |
| A la semana | **Pages** (cobertura): cuántas indexadas y cuántas no, con el motivo |
| A las 2–4 semanas | **Performance**: primeras impresiones y búsquedas |
| Cuando aparezca | **Core Web Vitals**: puede tardar meses o no aparecer, por falta de tráfico |

---

### Parte B · Google Business Profile

#### ⚠️ La decisión que hay que tomar antes de empezar

Para verificar un perfil, **Google necesita una dirección física real**. No
acepta apartados de correo ni oficinas virtuales. La tuya es un domicilio
particular.

Hay que separar dos cosas que hasta ahora íbamos juntando:

| | |
|---|---|
| **Publicar la dirección** | ❌ Nunca. Ni en el sitio, ni en el brochure, ni en el perfil público |
| **Dársela a Google para verificar** | ✅ Es inevitable, y queda **oculta** al público si configuras el perfil como negocio de área de servicio |

Y hay algo más que debes saber de antemano: la verificación suele hacerse **por
vídeo**, y a un negocio en domicilio pueden pedirle grabar la señalización de
la calle, el número de la casa y la entrada. Es privado —solo lo ve el equipo
de verificación de Google— pero es real y conviene que no te pille por
sorpresa.

**Si no quieres pasar por ahí**, el sprint se queda en la Parte A. Pierdes el
bloque de resultados locales de Google, que es el más visible para búsquedas
tipo «desarrollo web Bucaramanga», pero el SEO orgánico sigue funcionando.
Es una decisión legítima.

#### B1 · Crear el perfil

1. `business.google.com` → **Add business**
2. Nombre: **InnovaWebb**
   > Exactamente así, sin añadir servicios ni ciudad. Nombres tipo «InnovaWebb
   > — Desarrollo Web Bucaramanga» violan las normas de Google y son causa
   > frecuente de suspensión.
3. **Categoría principal** — la que más pesa en el posicionamiento local.
   Recomendación: **Diseñador de sitios web**, porque es lo que más busca tu
   comprador. «Empresa de software» describe mejor lo que haces, pero casi
   nadie lo escribe en Google.
4. **Categorías secundarias**: empresa de software, servicio de diseño,
   consultor informático — las que encajen.

#### B2 · La configuración crítica

Cuando pregunte **«¿Quieres añadir una ubicación que los clientes puedan
visitar?»** → responde **NO**.

Eso convierte el perfil en **negocio de área de servicio** y la dirección queda
oculta. Elegirlo aquí es mucho más fácil que corregirlo después.

#### B3 · Áreas de servicio

Se definen por ciudad o código postal, no por radio. Google permite hasta 20.

Propuesta de partida, ajústala a tu cobertura real:

- Bucaramanga
- Floridablanca
- Girón
- Piedecuesta

> **No pongas «toda Colombia».** Un área enorme diluye tu relevancia local en
> lugar de ampliarla: Google muestra negocios cercanos a quien busca, y
> declarar que atiendes en todas partes no te hace aparecer en todas partes.
> Que trabajas en remoto para el país entero ya lo dice tu sitio.

#### B4 · Completar el perfil

| Campo | Qué poner |
|---|---|
| Teléfono | +57 300 759 4787 |
| Sitio web | `https://innovawebb.com` |
| Horario | El real. Si no atiendes fines de semana, dilo |
| Logo | Cuadrado, de `Logo_Kit/` |
| Portada | 1200 × 630. Sirve la de Open Graph que ya existe |
| Descripción | 750 caracteres. Que describa qué haces y dónde, sin repetir la categoría ni meter palabras clave a la fuerza |

#### B5 · Verificar

Sigue el método que te ofrezca Google: vídeo, llamada o postal. Varía según
el país y la categoría, y no lo eliges tú.

Si piden vídeo, ten a mano: el número de la casa visible, la entrada, tu
equipo de trabajo y algo que acredite el negocio — tarjetas, el RUT, una
factura.

---

### Verificación del sprint

- [ ] Search Console verificado, propiedad de **dominio**
- [ ] Sitemap enviado, estado *Success*, **10 URLs** detectadas
- [ ] Indexación solicitada para portada, servicios y contacto
- [ ] Perfil de Google Business creado **sin dirección pública**
- [ ] Áreas de servicio declaradas
- [ ] Verificación del perfil iniciada o completada
- [ ] A la semana: revisado el informe **Pages** de Search Console

### Para tus apuntes

Este sprint produce poco código y mucho conocimiento operativo. Anota:

- El registro TXT que usaste y por qué la propiedad de dominio y no la de
  prefijo
- Qué categoría principal elegiste y con qué criterio
- Cuánto tardó Google en indexar la primera página
- Cuántas páginas indexó de las diez, y el motivo de las que no

> Esto que estás haciendo **es un servicio que puedes cobrar**. Montar Search
> Console y Google Business a un cliente es trabajo real que la mayoría de
> negocios pequeños no sabe hacer. Documenta el procedimiento como si fueras a
> repetirlo, porque lo vas a repetir.

---

## Sprint 2.7b · Adicionales con precio

Continuación del 2.7. Desarrollo web publica seis adicionales con precio en
`/servicios`, justo debajo de «Qué no incluye», y cada nivel declara dos
rondas de ajustes. La fuente es `content/borradores/servicios-adicionales.md`.
Los números de cómo se calculó cada precio están en ese borrador y no salen de
ahí; lo que sigue son las ideas, que sí se estudian.

### El piso no es el precio

Multiplicar las horas que te toma algo por tu tarifa da el **piso**: lo mínimo
que tienes que cobrar para no perder dinero. No dice cuánto cobrar. El precio
sale de cuánto vale para el cliente y de lo que cuesta la alternativa que
tiene.

Si cobras al piso todo lo que vendes, trabajas sin margen: cualquier
estimación que se quede corta te deja perdiendo, y no queda nada para el mes
en que no entra ningún proyecto. El piso sirve para una sola pregunta:
¿por debajo de qué número digo que no?

### Margen de reutilización

Los adicionales son de dos tipos, y no se tratan igual:

- **Los que reutilizan lo ya pagado.** Una sección más no empieza de cero: el
  sistema de diseño, el despliegue y el panel ya existen. Por eso puede costar
  mucho menos que una sección del paquete —el texto de la página lo dice:
  «no cuesta lo que costó la primera»— y aun así ser el adicional que más deja.
  El cliente paga menos que por la primera y tú trabajas mucho menos que en la
  primera. Cobrarla a horas regalaría justo la parte rentable.
- **Los que son puro tiempo.** La redacción, una ronda de ajustes, un artículo.
  No reutilizan nada, así que el precio queda cerca del piso. La redacción va
  justo en el piso a propósito: se ofrece como comodidad para que el cliente no
  tenga que buscar a otro proveedor, no como negocio.

### Por qué no se publica la tarifa por hora

Si el cliente conoce la tarifa, puede dividir cada precio entre ella y
obtener las horas. A partir de ahí la negociación deja de ser sobre el valor
(«¿cuánto me sirve una sección más?») y pasa a ser sobre el tiempo («¿de
verdad te toma tanto?»). Y esa discusión siempre se pierde: el cliente no ve
el trabajo, solo el número, y cualquier hora le parece inflada.

Peor todavía con los adicionales que reutilizan: la división revelaría que el
precio está muy por encima de las horas, y lo que es un margen legítimo se
leería como un abuso. Se publica el precio, que es lo que el cliente compra;
la tarifa es una herramienta interna para saber dónde está el piso.

### Un compromiso sin número es una zona gris

Hasta este sprint, «Qué incluye» no decía cuántas rondas de ajustes trae un
nivel. Es el mismo problema que tenía la bolsa de horas del soporte en el 2.7:
sin número, el cliente que entiende poco asume que son ilimitadas, y el que
entiende desconfía. Las dos lecturas juegan en contra.

Además, sin número el adicional «Una ronda extra de ajustes» no tiene
sentido: ¿extra sobre cuántas? Por eso los dos cambios van juntos: «Qué
incluye» dice dos, y el adicional pone precio a la tercera.

### Medido tras el despliegue

**Peso de `/servicios` en producción** (27-10-2026, `curl` con Brotli):
18.280 B de cuerpo + 583 B de cabeceras = **18.863 B**. La estimación era
18.885 B (Brotli local × 1,073 + cabeceras): la realidad pesó **22 bytes
menos**. La página ya cruzaba el umbral antes del sprint (17.618 B), así que el
cambio no le añadió un viaje de ida y vuelta; solo la hizo más grande.

En esta página el factor real fue 1,066 antes del sprint y 1,072 después. **El
factor cambia incluso dentro de una misma página** cuando cambia su contenido:
otra razón para estimar con el máximo y no con el promedio.

**Lighthouse de `/servicios` en producción** (03-11-2026, línea de comandos,
móvil, cinco corridas):

| Corrida | Rendimiento | Accesibilidad | LCP |
|---|---|---|---|
| 1 | 99 | 100 | 1.083 ms |
| 2 | 100 | 100 | 989 ms |
| 3 | 100 | 100 | 1.007 ms |
| 4 | 100 | 100 | 1.032 ms |
| 5 | 100 | 100 | 977 ms |
| **Mediana** | **100** | **100** | **1.007 ms** |

Un kilobyte comprimido más no movió el rendimiento: lo que publica la página
—«como mínimo 97 y 100»— sigue siendo cierto y queda medido.

---

## Sprint 2.9 · Medición y cierre

**Hecho el 12-11-2026**, con los últimos 28 días de Search Console (del 15 de
octubre al 11 de noviembre, aproximadamente). Se adelantó del 16 al 12 porque
el sitemap se envió el 18 de octubre y ya había casi un mes de datos.

### Los números

| Métrica | Valor |
|---|---|
| Páginas indexadas | **16 de 16** |
| Impresiones | 40 |
| Clics | 4 |
| CTR medio | 10 % |
| Posición media | 9,1 |

**Por página:**

| Página | Clics | Impresiones | Posición |
|---|---|---|---|
| `/` (portada) | 3 | 21 | 5,3 |
| `/servicios` | 0 | 15 | 5,7 |
| `/contacto` | 0 | 12 | 5,7 |
| `/desarrollo-web-bucaramanga` | **1** | 6 | 13,5 |
| `/nosotros` | 0 | 5 | 17,8 |
| `/productos/fixtrack-pro` | 0 | 3 | 10,7 |
| `/blog/el-build-que-no-usaba-cpu` | 0 | 3 | 7,0 |
| `/blog/2026-10-03-sistema-de-diseno-y-contraste` (URL antigua, redirigida) | 0 | 3 | 7,7 |

**Consultas visibles:** solo tres, con una impresión cada una: «fixtrack»
(posición 7), «innovaweb» (12) y «tres personas» (61). Las otras 37
impresiones vienen de consultas que Google **oculta por privacidad** porque
las buscaron muy pocas personas. Con este volumen es lo normal.

### Qué dicen los datos

**1. Casi todo el tráfico es de marca: gente que ya te conocía.** La portada,
`/servicios` y `/contacto` aparecen en posiciones de 5 a 6, con impresiones
parecidas. Es el patrón típico de alguien que busca «innovawebb»: Google
muestra la portada y, debajo, los enlaces a las páginas internas. Parte de
esas búsquedas pueden ser tuyas o de conocidos.

**2. Hay una sola señal de que alguien te encontró sin conocerte:
`/desarrollo-web-bucaramanga`.** Un clic en 6 impresiones, en posición 13,5,
o sea en la segunda página de Google. Es la única página de intención
comercial local, y es justo la que se construyó para eso en el 2.5. Funciona,
pero todavía no está en la primera página.

**3. El blog no trae clientes, y era de esperar.** Los artículos son técnicos
y le hablan a otros desarrolladores. Sirven como prueba de oficio cuando
alguien ya llegó, no como puerta de entrada.

**4. Hay quien te busca mal escrito.** «innovaweb», con una sola b, te pone en
la posición 12. Es la marca escrita como suena. No se corrige forzando el
error en el sitio: se corrige con más presencia de la marca bien escrita en
Google Business, Instagram y Facebook.

**5. La URL antigua del primer artículo sigue recibiendo impresiones.** La
redirección del 26-10 está en su sitio, y Google terminará pasando las
impresiones a la URL nueva. No hay nada que hacer.

### Lo que se decidió con estos datos

- **El SEO pasa a mantenimiento.** Con 40 impresiones en un mes no hay
  información suficiente para rediseñar contenido, y el cuello de botella hoy
  no es que te encuentren en Google: es salir a buscar clientes. Por eso las
  próximas semanas son **comerciales**.
- **Search Console se revisa una vez al mes**, el primer lunes, con la misma
  lectura: indexadas, impresiones, clics y qué páginas no son de marca.
- **La página a vigilar es `/desarrollo-web-bucaramanga`.** Si en la revisión
  mensual sigue en la segunda página, el siguiente trabajo de SEO es ella:
  enlazarla desde Google Business y desde las redes, y reforzar su contenido.
- **Los próximos artículos, cuando se retome el blog, buscarán al cliente y no
  al desarrollador.** Por ejemplo: cuánto cuesta una página web en
  Bucaramanga, o cómo saber si tu empresa necesita software a medida. Los que
  ya están se quedan como prueba de oficio.

### Lo que la fase dejó

Al empezar, el sitio tenía nueve páginas, 97 en Lighthouse y cero visitas.
Al cerrar:

- 16 páginas indexadas, verificadas una por una
- Search Console y Google Business verificados, este último como negocio de
  área de servicio y sin dirección pública
- Datos estructurados validados
- Modo oscuro con contraste medido en los dos temas
- Botón de WhatsApp que dice desde qué página llegó cada persona
- Página comercial local, blog con cuatro artículos y RSS
- Precios con la distinción «a medida» y seis adicionales publicados
- La regla del umbral de 14.600 bytes con su factor de calibración medido

Y la primera visita que llegó sin conocerte, por la página que se construyó
para eso.

---

## Autoevaluación

Al cerrar la fase, responde por escrito y sin mirar, en un apunte de
`docs/apuntes/`. **Es lo único que falta para dar la fase por cerrada del
todo:** si no puedes explicarlo con tus palabras, no lo aprendiste, aunque el
sitio funcione.

1. ¿Qué diferencia hay entre estar indexado y estar posicionado?
2. ¿Por qué tu perfil de Google Business no muestra una dirección?
3. ¿Qué son los datos estructurados y qué NO garantizan?
4. ¿Por qué el modo oscuro se hizo antes de crear páginas nuevas?
5. ¿Qué es la canibalización y cómo se evita?
6. ¿Por qué las posiciones en Google no son criterio de cierre de esta fase?
7. ¿De dónde sale el contenido de tus artículos, y por qué de ahí?
8. ¿Por qué la redacción de textos se cobra al piso y la sección adicional no?
9. ¿Qué tiene que existir antes de construir un cotizador, y por qué en ese
   orden?

<!--
BORRADOR DE CONTENIDO — Actualización de /servicios (sprint 2.7)

Fuente para que Claude Code actualice `src/content/servicios.ts`.

⚠️ QUÉ PROBLEMA RESUELVE ESTE SPRINT

  Los precios NO cambian. Ninguno. Lo que cambia es que hoy la página
  publica un precio de desarrollo a medida sin decir en ninguna parte
  que es a medida.

  El cliente que compara llega a /servicios, ve $4.500.000, y lo compara
  mentalmente con los sitios en WordPress de $2.800.000 que vio antes —
  porque nada en la página le dio un motivo para compararlo con otra cosa.

  Este sprint hace visible la distinción, en el único lugar donde importa:
  al lado del precio.

⚠️ RESTRICCIONES DE VERACIDAD — LEER ANTES DE ESCRIBIR UNA LÍNEA

  1. NO se cambia ningún precio. $1.800.000 / $4.500.000 / $7.000.000 y
     los de los otros tres servicios quedan exactamente como están.
  2. NO se nombra ninguna agencia competidora, ni se cita ningún precio
     ajeno. Ni en el texto visible ni en los comentarios del código.
  3. NO se publica ninguna afirmación comparativa con cifras ajenas
     («otras agencias cobran el doble», «hasta 3 veces más»). Se describe
     la diferencia de producto; la conclusión la saca el lector.
  4. Las cifras de Lighthouse siguen siendo 97 mínimo en rendimiento y
     100 en accesibilidad. No se tocan ni se redondean.
  5. La bolsa de horas pasa a ser DOS horas al mes. Decisión de David,
     19-10-2026. Es un compromiso comercial publicado: no se cambia.
  6. NO prometer plazos distintos a los publicados: 10–15 días,
     3–5 semanas, 5–8 semanas.
  7. El bloque nuevo de la sección 2 habla de plantillas sin descalificar
     a quien las usa. Si el texto suena a desprecio, está mal escrito.
  8. La dirección no aparece. Sigue siendo un domicilio particular.
-->

# Actualización de servicios y precios · v2

## Resumen de los cambios

| # | Qué | Dónde en `servicios.ts` |
|---|---|---|
| 1 | Cada nivel de desarrollo web declara que es a medida | `services[0].tiers[*].description` |
| 2 | Bloque nuevo: por qué no cuesta $400.000 | `services[0]`, campo nuevo |
| 3 | La bolsa de horas pasa a ser de 2 horas | `support.included[4]` |
| 4 | El precio se sostiene 15 días | `pricingNote` |

Nada más. Cuatro cambios, ningún precio tocado.

---

## 1 · Los niveles declaran la tecnología

**El problema.** Hoy los tres niveles se describen por tamaño:

```
Landing de conversión  →  «Una página, para campañas y lanzamientos.»
Sitio corporativo      →  «Hasta 8 secciones, con blog y panel de edición.»
Tienda en línea        →  «Catálogo, carrito, pasarelas colombianas y panel de edición.»
```

Son descripciones correctas y no dicen lo único que explica el precio.
«Hasta 8 secciones con blog y panel» describe igual de bien un sitio en
WordPress que cuesta la mitad.

El dato está en `whatWeBuild`, arriba, en una frase que el cliente ya pasó
cuando llega a la tabla de precios. **Tiene que estar al lado del número.**

**Los tres nuevos textos** — se reemplaza `description` en cada nivel:

### Landing de conversión · $1.800.000 · 10–15 días

> Una página, construida en código para campañas y lanzamientos. Sin
> plantilla de por medio: carga en menos de un segundo, que es lo que
> decide si el visitante que pagaste se queda.

### Sitio corporativo · $4.500.000 · 3–5 semanas

> Hasta 8 secciones, con blog y panel de edición. Programado desde cero
> en Next.js, sin WordPress ni plugins — por eso se puede extender dentro
> de dos años sin rehacerlo.

### Tienda en línea · $7.000.000 · 5–8 semanas

> Catálogo, carrito, pasarelas colombianas y panel de edición. Tienda
> propia, no una plantilla de Shopify o WooCommerce adaptada: las reglas
> de precio, envío y descuento son las de tu negocio, no las que permite
> el tema que compraste.

> **Nota para quien lo escriba:** las tres frases siguen el mismo patrón
> —qué es, qué no es, qué consecuencia tiene— y eso es deliberado: hace
> que los tres niveles se puedan comparar de un vistazo. No «mejorar» el
> ritmo rompiendo el paralelismo.

---

## 2 · Bloque nuevo: por qué no cuesta $400.000

**Por qué va.** Es la objeción número uno y hoy la página no la responde.
El cliente ve anuncios de sitios por $300.000 o $400.000, llega aquí, ve
$1.800.000, y se va sin escribir. No porque el precio sea malo, sino
porque nadie le explicó que son dos productos distintos.

Responderla por escrito hace tres cosas: convierte al que duda, ahorra
reuniones que no iban a cerrar, y genera confianza — porque admite
abiertamente que a veces la opción barata es la correcta.

**Dónde va.** En el servicio de desarrollo web, **después de
«Qué no incluye» y antes de «Cómo lo comprobamos»**. Es decir: después de
que el cliente ya vio los precios y los límites, justo cuando está
decidiendo si escribe o cierra la pestaña.

Técnicamente es un campo nuevo y opcional en el tipo `Service`, igual que
`approach` lo es hoy para IA y automatización:

```ts
// Responde la objeción del precio en el único servicio donde aparece:
// los anuncios de sitios baratos no compiten con el software a medida.
comparison?: { title: string; intro: RichText; options: ComparisonOption[]; close: RichText };
```

### Titular

**Sí, existen sitios por $400.000. Hablemos de eso.**

### Entradilla

Los has visto en anuncios y son reales. No son una estafa: son **otro
producto**. Vale la pena saber cuál de los dos necesitas antes de pagar
cualquiera de los dos, y eso depende de tu negocio, no de tu presupuesto.

### Las tres opciones

> Formato: tres bloques, cada uno con su título, qué recibes y para quién
> es la decisión correcta. El tercero es el nuestro y va al final.

**Una plantilla configurada · desde $300.000**

Compras un diseño ya hecho y alguien le cambia los textos, las fotos y
los colores. Es rápido —días— y es lo más barato que hay.

*Es la decisión correcta si* necesitas existir en internet, tener dónde
mandar a quien te busca, y el sitio no es de donde van a venir tus
clientes. Para muchos negocios esto es exactamente lo que hace falta, y
decírtelo nos ahorra tiempo a los dos.

*Dónde se queda corta:* carga lenta, porque arrastra código de un diseño
pensado para mil negocios distintos. Difícil de cambiar sin romper algo.
Y cuando el negocio crece, no crece con él: se rehace.

**Un sitio en WordPress con plugins · desde $2.000.000**

Un gestor de contenidos con extensiones para cada cosa: formularios,
tienda, reservas, SEO. Es el estándar de la industria y funciona.

*Es la decisión correcta si* vas a publicar mucho contenido tú mismo,
necesitas funciones muy variadas rápido, y te sirve que lo pueda mantener
casi cualquier proveedor.

*Dónde se queda corta:* cada plugin es código de un tercero que hay que
actualizar, que puede chocar con otro y que es la vía de entrada más común
cuando un sitio se hackea. La velocidad se pelea plugin por plugin.

**Desarrollo a medida en código · desde $1.800.000**

Lo que hacemos. Se programa el sitio desde cero con Next.js y React —las
mismas herramientas con las que están construidas las aplicaciones web que
usas todos los días—. No hay plantilla ni plugins: solo el código que tu
sitio necesita.

*Es la decisión correcta si* el sitio tiene que vender, o va a recibir
tráfico que pagaste, o tiene que seguir creciendo en dos años, o maneja
información y procesos propios.

*Lo que cuesta:* más dinero y más tiempo que las otras dos. Si tu caso es
el primero de esta lista, no te lo vamos a vender.

### Cierre

Una cosa que conviene saber: **a medida no es una categoría de precio, es
una categoría de producto.** Un sitio corporativo programado desde cero y
uno montado sobre una plantilla pueden tener las mismas ocho secciones y
verse parecidos el día de la entrega. Lo que los separa aparece después —
en la velocidad, en lo que cuesta cambiarlos y en cuánto aguantan antes de
que haya que empezar de nuevo.

Por eso publicamos los precios y publicamos esto. **La comparación barata
es entre números; la que sirve es entre productos.**

> **Restricción:** este cierre NO puede terminar insinuando que las otras
> agencias de desarrollo a medida son caras, ni citar cifras ajenas. El
> argumento es producto contra producto, no precio contra precio.

---

## 3 · La bolsa de horas, con número

**El problema.** Hoy dice:

> «Una bolsa de horas mensual para mejoras pequeñas»

Sin número, eso no es un compromiso: es una zona gris. El cliente que
entiende poco asume que son muchas; el que entiende, desconfía. Las dos
lecturas juegan en contra.

**El texto nuevo** — reemplaza `support.included[4]`:

> «Dos horas al mes para mejoras pequeñas, que se acumulan hasta tres
> meses si no las usas»

La acumulación es lo que convierte el número en algo atractivo en lugar de
una limitación: dos horas suenan a poco, seis acumuladas suenan a algo que
alcanza para un cambio de verdad.

**Decidido el 19-10-2026.** El soporte mensual se queda en **$600.000**.
Con dos horas incluidas, el resto del valor está en seguridad, respaldos
verificados e informe — que es trabajo que se hace exista o no una
solicitud del cliente. Es sostenible y se puede defender en una reunión.

---

## 4 · El precio se sostiene 15 días

Una frase al final de `pricingNote`:

> «Un precio que te damos se sostiene 15 días calendario.»

Es un compromiso que no cuesta nada, cierra la puerta a la negociación
eterna y se lee como profesional. El cliente que vuelve en dos meses
recibe un precio nuevo, y lo sabe desde el principio.

---

## Pendiente de tu decisión · no entra en este sprint

Dos cosas salieron del análisis de mercado y **no van en este sprint**
porque son compromisos comerciales que tienes que decidir tú, no cambios
de redacción.

### A · Lista de adicionales con precio

> **Resuelto el 27-10-2026** en el sprint 2.7b: ver `servicios-adicionales.md`.

Las agencias que publican precios cobran aparte cada cosa que no está en
el paquete base, y la publican: una sección más, la redacción de los
textos, un blog con artículos, la migración de un sitio viejo, un idioma
más, una ronda extra de ajustes.

Esto hace dos cosas a la vez que te convienen: el precio base se lee
como **base** y no como total —lo que reduce la sensación de caro—, y el
cliente arma su proyecto hacia arriba sin que tú tengas que empujarlo.

Hoy no tienes ninguno publicado. Todo lo que no está en el paquete entra
en una cotización particular, lo que significa una reunión más por cada
pregunta.

**Lo que hace falta antes de construirlo:** tus números. No los puedo
proponer yo, porque dependen de cuánto te toma cada cosa a ti. El cálculo
que sí te sirve es sencillo: tus horas reales por tu tarifa, que todavía
no has fijado. **Fijar tu tarifa por hora es el paso previo** — y es un
número que vas a necesitar también para cotizar software a medida.

### B · Garantía de entrega a tiempo

Un compromiso del tipo «si nos pasamos del plazo, descontamos un
porcentaje por cada semana de retraso». Hay agencias que lo ofrecen y es
un argumento fuerte, porque el miedo real del cliente no es el precio: es
que el proyecto se eternice.

**Te conviene si** cumples tus plazos — y hasta hoy los has cumplido.
**Te expone si** el retraso viene del cliente, que es el caso más común:
los textos y las fotos no llegan.

Si lo quieres, la condición tiene que decir que **el reloj arranca cuando
el contenido está completo**, no cuando se firma. Eso ya está escrito así
en `/desarrollo-web-bucaramanga`, así que la base existe.

---

<!--
DECIDIDO EL 19-10-2026

- [x] Los precios se mantienen. El análisis de mercado mostró que el
      problema no era el precio sino la ausencia de la distinción
      «a medida» junto al precio
- [x] No se crea un nivel de entrada barato. Se rechaza ese mercado de
      forma explícita y honesta, en el bloque de la sección 2
- [x] Bolsa de horas: 2 al mes, acumulables hasta 3 meses
- [x] Soporte mensual: se queda en $600.000
- [x] Tarifa por hora: $50.000 COP, fijada el 26-10-2026. Desbloquea la
      lista de adicionales
- [ ] Garantía de entrega: sin decidir
-->

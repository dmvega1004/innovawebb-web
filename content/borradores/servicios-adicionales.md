<!--
BORRADOR DE CONTENIDO — Lista de adicionales con precio en /servicios
(sprint 2.7b)

Fuente para que Claude Code actualice `src/content/servicios.ts` y el
componente que pinta los servicios.

⚠️ QUÉ PROBLEMA RESUELVE ESTE SPRINT

  Hoy /servicios publica tres precios de desarrollo web y nada más. Todo
  lo que no está en el paquete —una sección más, los textos, un segundo
  idioma— obliga a una reunión para saber cuánto cuesta.

  Publicar los adicionales hace dos cosas: el precio base se lee como
  base y no como total, y el cliente arma su proyecto hacia arriba sin
  que nadie lo empuje. También es el paso previo obligado del cotizador
  de la fase 3: tarifa → adicionales → cotizador.

⚠️ RESTRICCIONES DE VERACIDAD — LEER ANTES DE ESCRIBIR UNA LÍNEA

  1. Los seis precios son los de la tabla de la sección 2, exactamente.
     NO se redondean, NO se cambian, NO se añade ningún adicional que no
     esté en la tabla.
  2. NUNCA se publica la tarifa por hora, ni las horas estimadas, ni el
     piso de cada adicional. Ni en el texto visible ni en los
     comentarios del código. La sección 4 de este borrador es interna y
     no sale de aquí.
  3. NO se cita ningún precio de mercado ni se nombra ninguna agencia.
     Las referencias de la sección 4 son para decidir, no para publicar.
  4. Los adicionales son SOLO de desarrollo web. Software a medida, apps
     e IA se cotizan completos y no llevan lista.
  5. NO se cambia ningún precio base, ningún plazo, ni el precio del
     soporte. La bolsa de dos horas del soporte sigue igual.
  6. El sitio tutea. Nada de usted.
  7. NO prometer posiciones en Google. El artículo de blog ayuda a que
     te encuentren; no garantiza nada, y el texto lo dice.
  8. Los valores son finales: InnovaWebb no es responsable de IVA. Eso
     ya lo dice `pricingNote`; no se repite en cada adicional.
  9. La dirección no aparece. Sigue siendo un domicilio particular.
-->

# Adicionales con precio · /servicios

## Resumen de los cambios

| # | Qué | Dónde en `servicios.ts` |
|---|---|---|
| 1 | Bloque nuevo: los seis adicionales con su precio | `services[0]`, campo nuevo `addOns` |
| 2 | «Qué incluye» suma las dos rondas de ajustes | `services[0].included`, un elemento nuevo |
| 3 | «Qué no incluye» remite la redacción al adicional | `services[0].excluded[0]` |

Tres cambios. Ningún precio existente se toca.

---

## 1 · Dónde va el bloque

En el servicio de desarrollo web, **justo después de «Qué no incluye» y
antes del bloque «Sí, existen sitios por $400.000»**.

El orden de lectura queda así: esto cuesta → esto incluye → esto no
incluye → **esto puedes sumar** → por qué no cuesta $400.000 → cómo lo
comprobamos.

Va pegado a «Qué no incluye» por una razón: la primera exclusión es la
redacción de los textos, y el lector que la acaba de leer se pregunta
«¿y si no puedo escribirlos yo?». La respuesta tiene que estar en la
línea siguiente, no tres bloques más abajo.

---

## 2 · El contenido visible

### Titular

**Lo que puedes sumar**

> Sigue el patrón de los otros apartados del servicio («Qué incluye»,
> «Qué no incluye»): corto y en la voz del lector.

### Entradilla

Los precios de arriba son la base. Si tu proyecto necesita algo más,
esto es lo que cuesta, sin reunión de por medio.

### Los seis adicionales

| Adicional | Precio | Texto |
|---|---|---|
| **Una sección más** | $300.000 | Una página más sobre las que incluye tu nivel, con el diseño del sitio, adaptada a móvil y lista para Google. Reutiliza lo que ya está construido: por eso no cuesta lo que costó la primera. |
| **Redacción de textos** | $100.000 por sección | Te entrevistamos, escribimos los textos de la sección y los corregimos una vez con tus comentarios. El conocimiento del negocio sigue siendo tuyo; nosotros lo ponemos en palabras. |
| **Un artículo de blog** | $250.000 | Escrito, revisado contigo y publicado, pensado para responder lo que tus clientes buscan. Ayuda a que te encuentren; ningún artículo garantiza una posición en Google. |
| **Migración de tu sitio actual** | Desde $500.000 | Pasamos el contenido de tu sitio viejo al nuevo y redirigimos cada dirección antigua a la nueva, para que Google y los enlaces que ya tienes no terminen en una página de error. El precio sube con el número de páginas. |
| **Un idioma más** | Desde $900.000 | El sitio preparado para dos idiomas: una dirección por idioma y la señal que le dice a Google qué página corresponde a cuál. La traducción no está incluida. |
| **Una ronda extra de ajustes** | $200.000 | Cada nivel trae dos rondas de ajustes antes de la entrega. Si necesitas una tercera, cuesta esto. Lo que surja después de entregar entra en el soporte, que los primeros 30 días va sin costo. |

> **Nota para quien lo escriba:** los seis textos siguen el mismo
> patrón —qué recibes y, cuando hace falta, qué no—. El adicional de
> idioma dice que la traducción no está incluida, y el de blog que no
> promete posiciones, porque son justo los dos malentendidos que más
> reclamos generan. No quitar esas frases para acortar.

> **Sobre «Desde»:** migración e idioma dependen del tamaño del sitio,
> por eso llevan «Desde». Los otros cuatro son precios cerrados. La
> palabra «Desde» ya existe en `labels.priceFrom`; se reutiliza.

---

## 3 · Los otros dos cambios

### «Qué incluye» suma las rondas

Se añade **al final** de `services[0].included`:

> «Dos rondas de ajustes antes de la entrega»

**Por qué hace falta.** Sin este número, el adicional «Una ronda extra
de ajustes» no tiene sentido: extra ¿sobre cuántas? Igual que pasó con
la bolsa de horas en el 2.7, un compromiso sin número es una zona gris.

**Decidido el 27-10-2026:** dos rondas por nivel.

### «Qué no incluye» remite al adicional

Hoy dice:

> «La redacción de todos los textos. Te acompañamos y proponemos, pero el
> conocimiento del negocio es tuyo»

Pasa a decir:

> «La redacción de los textos, que puedes sumar como adicional. Te
> acompañamos y proponemos, pero el conocimiento del negocio es tuyo»

Sigue siendo una exclusión —el paquete base no la trae— pero ya no es un
callejón sin salida.

---

## 4 · Cómo se calcularon los precios · INTERNO, NO SE PUBLICA

Tarifa por hora: **$50.000 COP**, fijada el 26-10-2026. Es el **piso**:
lo mínimo para no perder dinero. El precio publicado sale de cuánto vale
para el cliente, nunca de multiplicar horas por tarifa.

| Adicional | Horas | Piso | Precio | Por encima del piso |
|---|---|---|---|---|
| Una sección más | 4 | $200.000 | $300.000 | +50 % |
| Redacción de textos | 2 por sección | $100.000 | $100.000 | 0 % |
| Un artículo de blog | 4 | $200.000 | $250.000 | +25 % |
| Migración | 8 o más | $400.000 | desde $500.000 | +25 % |
| Un idioma más | 10 | $500.000 | desde $900.000 | +80 % |
| Una ronda extra de ajustes | 3 | $150.000 | $200.000 | +33 % |

**Dos tipos de adicional, y por qué tienen márgenes distintos:**

- **Los que reutilizan lo ya pagado** (sección, idioma). El sistema de
  diseño, el despliegue y el panel ya existen. Cobrarlos a horas
  regalaría justo la parte rentable del negocio.
- **Los que son puro tiempo** (redacción, ajustes, artículo). No
  reutilizan nada, así que el precio queda cerca del piso.

**La redacción va al piso a propósito.** El mercado de redacción paga
menos que tu hora: un redactor independiente cobra entre $35.000 y
$80.000 por 500 palabras. Por encima de $100.000 por sección se vería
caro. Se ofrece como comodidad para el cliente, no como negocio.

**Referencias de mercado (27-10-2026).** Son precios que publican las
propias agencias colombianas en sus blogs: sirven para orientarse, no
son un estudio. Por la restricción 3, no salen de este archivo.

| Adicional | Referencia |
|---|---|
| Sección | Sitios corporativos de 5 a 10 páginas: $2.500.000 a $9.000.000, o sea $300.000 a $900.000 por página con todo incluido |
| Redacción | $35.000 a $80.000 por 500 palabras |
| Artículo de blog | $50.000 a $300.000 uno general; $350.000 a $700.000 uno optimizado por un especialista en SEO |
| Migración | Desde $2.500.000, pero incluye construir el sitio nuevo |
| Idioma | 100 USD por cada página en otro idioma en una agencia; en otras, solo en proyectos de más de $15.000.000 |
| Ronda de ajustes | Sin precio publicado. Se recomienda incluir dos o tres rondas por etapa |
| Tarifa por hora | Freelance de 0 a 2 años: $30.000 a $50.000; de 3 a 5 años: $60.000 a $100.000 |

---

<!--
DECIDIDO EL 27-10-2026

- [x] Seis adicionales, solo en desarrollo web, con los precios de la
      sección 2
- [x] Redacción a $100.000 por sección (bajó de $150.000 tras comparar
      con el mercado)
- [x] Dos rondas de ajustes incluidas en cada nivel
- [x] La tarifa por hora no se publica nunca
- [ ] Garantía de entrega a tiempo: sigue sin decidir. No entra aquí
-->

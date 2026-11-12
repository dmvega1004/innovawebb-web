# Autoevaluación de la fase 2 · Que te encuentren

**Fecha:** 2026-11-12
**Fase:** F2, cierre
**Tiempo dedicado:** ~1h

> Las respuestas están copiadas tal como las escribí, sin corregir, de
> memoria y sin mirar el informe. La revisión de la sección 2 la hizo Claude
> después, contra `docs/fase-2-contenido.md`. Según la regla 5 del método,
> este apunte no se reescribe: lo que entienda mejor después va en un apunte
> nuevo.

---

## 1. Mis respuestas

**1. ¿Qué diferencia hay entre estar indexado y estar posicionado?**

indexado es cuando google reconoce y tiene el sitio web o la pagina en la base de datos y en cambio posicionada es la posicion en que se encuentra esa pagina web en el buscador de google que constantemente esta compitiendo por aparecer en los primeros lugares, lo primero e importante es que el sitio web este indexado en google

**2. ¿Por qué tu perfil de Google Business no muestra una dirección?**

para mi caso tengo condigurado mi necgocio como area de servcio no es una tienda fisica, restaurante o algo por el estio donde si necesito publicar mi direccion para que el cliente conozca el local en este caso ofresco un servicio pero no necesito mostrar mi direccion de residencia para el servicio que ofresco google no lo obliga o lo necesita

**3. ¿Qué son los datos estructurados y qué NO garantizan?**

los datos estructurados son un bloque de datos en formato JSON-LD, no es visible para el visitante del sitio web pero si le dice a google o le da la informacion completa del sitio web por ejemplo si alguien busca innovawebb con esos datos estructurado google sabe que es o quien es innovawebb, la zona en la que atiende, servicio que ofrecen y demas. Estos datos estructurados no garantiza mejor posicion pero si elimina ambiguedad y permite que google muestren resultados

**4. ¿Por qué el modo oscuro se hizo antes de crear páginas nuevas?**

por rendimiento, el modo oscuro toca la parte visual de todas las paginas, implementarlo con 16 paginas no es lo mismo que con 1 o 2 paginas, reduce esfuerzo y tiempo por eso se opto por implementar el modo oscuro antes para ver que ten bien se veia y si se veia bien se iba a implementar o mejorar para el resto de paginas

**5. ¿Qué es la canibalización y cómo se evita?**

canibalización es cuando dos paginas tienen la misma frase de busqueda o contenido de busqueda, google no sabe cual de las dos paginas posicionar y no se posiscionan bien en termino conceptual es una colision interna en los motores de busqueda y ocurre cuando la estructura de un sitio esta al segmentada y multiples urls apuntan a satisfacer la misma intencion exacta del usuario.
para evitarlo se rige bajo la regla de intentecion de una pagina, si no puedes explicar en una frase clara que busca alguien que deberia llegar a esa pagian no deberia existir dicha pagina

**6. ¿Por qué las posiciones en Google no son criterio de cierre de esta fase?**

la poscion de google no depende de mi un dominio relativamente nuevo de 2 o 4 semanas aun no compite el posicionamiento tarde meses y depende de factores que no controlo

**7. ¿De dónde sale el contenido de tus artículos, y por qué de ahí?**

los articulos sale de los apunte, cada aprendizaje que obtendo mienstras se construye cada fase queda documentado, errores, pruebas y demas, de hay es de donde deven salir los articulos para no perder tiempo investigando temas ajenos.

**8. ¿Por qué la redacción de textos se cobra al piso y la sección adicional no?**

a ver, segun lo que apuntamos la redaxion de textos no reutilza ningun trabajo previo y se ofrece como una comodidad al cliente, para que no tenga que buscar a otro proveedor externo no como un negocio principal. la seccion adicional reutiliza gran parte de lo que ya se pago y contruyo, al requerir mucho menos trabajo que crear un proyecto desde cero genera un mejor margen de ganacia cobrarlo al precio de costo es la parte mas rentable del serivcio

**9. ¿Qué tiene que existir antes de construir un cotizador, y por qué en ese orden?**

antes de contruir el cotizador que hace parte de la fase 3 debe existir la tarifa por hora y la lista de adicionales por precio, un cotizador con pocas obciones devuelve uno de los numeros que ya estan publicados en la pagina de servicios por lo que no aportaria nada nuevo. Su verdadero valor radica en poder calcular combinaciones con los adicionales. la tarifa por hora fija el piso financiero minimo, los adicionales con precio define las variables de personalizacion y el cotizador se convierte en la herramienta interactiva de venta que une ambas piezas

---

## 2. Revisión contra el informe

| # | Resultado | Lo que faltó o quedó impreciso |
|---|---|---|
| 1 | ✅ Completa | Para afinar: la indexación es **binaria** (la página está o no está) y se comprueba **página por página**; el posicionamiento es **gradual** y cambia con cada búsqueda |
| 2 | 🟡 A medias | Faltó la razón principal: **la dirección es un domicilio particular y nunca se publica**. Y hay una imprecisión: Google **sí** pide la dirección, para verificar el negocio; lo que hace es **mantenerla oculta** cuando el perfil se configura como negocio de área de servicio, al responder «No» a «¿Quieres añadir una ubicación que los clientes puedan visitar?» |
| 3 | ✅ Completa | Para afinar: lo que permite son resultados **enriquecidos**. Y el negocio se declara **una sola vez**, en el layout raíz |
| 4 | 🟡 A medias | La razón no es el rendimiento ni probar cómo se veía. Es **«primero el sistema, luego lo que se construye sobre él»**: con 9 páginas (no 16) el modo oscuro era un trabajo acotado, y cada página nueva **nace** preparada para los dos temas en vez de adaptarse después y verificar el contraste en el doble de superficie. Es la misma lógica por la que el sistema de diseño fue el sprint 1.2 |
| 5 | ✅ Completa | Muy bien. El ejemplo real del proyecto: el cotizador va en su **propia página**, y no dentro de `/desarrollo-web-bucaramanga`, porque responde otra intención |
| 6 | 🟡 A medias | Lo que escribiste es cierto, pero faltan las dos ideas que dan la respuesta: **no es que no importen**, es que **no dependen de ti en el plazo de una fase**. Lo que sí controlas, y lo que se exigió, es **estar correctamente presentado y medido**. Y ponerlas como criterio sería repetir el error del LCP de la fase 1: **fijar un número antes de entender el terreno** |
| 7 | ✅ Completa | Para afinar: también salen de `docs/casos/`. Y la razón de fondo no es solo ahorrar tiempo: **lo que te diferencia es que escribes sobre lo que construiste** |
| 8 | 🟡 A medias | El razonamiento es correcto hasta la última frase, que dice lo contrario: **cobrar la sección adicional a costo** (horas × tarifa) **regalaría** la parte más rentable. Por eso se cobra por encima del piso. La redacción, en cambio, va al piso porque no reutiliza nada y el mercado paga menos que tu hora |
| 9 | ✅ Completa | Muy bien explicado. El orden obligado, en una línea: **tarifa → adicionales → cotizador** |

**Balance:** 5 completas y 4 a medias (la 2, la 4, la 6 y la 8).

---

## 3. Lo que queda pendiente

- [ ] **Segunda vuelta de la 2, la 4, la 6 y la 8**, en un apunte nuevo dentro
      de unos días: releer la sección, cerrar el informe y responder de nuevo
      de memoria. Si salen completas, la fase queda cerrada también en la
      cabeza, no solo en el documento
- [ ] **Mi pregunta abierta**, lo que todavía no me cuadra de esta fase:
      [PENDIENTE: escríbela tú]

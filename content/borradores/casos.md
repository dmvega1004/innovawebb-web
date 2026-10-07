<!--
BORRADOR DE CONTENIDO — Páginas /casos, /casos/conta y /casos/taelco

Fuente para que Claude Code construya `src/content/casos.ts` y las páginas.

ESTRUCTURA: ruta dinámica `/casos/[slug]`. Una sola plantilla sirve para todos
los casos presentes y futuros. Hoy hay dos: `conta` y `taelco`. Añadir un
tercero debe ser añadir datos, no código.

⚠️ RESTRICCIONES DE VERACIDAD DE CONTA — vienen de las notas internas de
`docs/casos/conta.md` y son de obligado cumplimiento. Las de TAELCO están más
abajo, justo antes de su ficha:

  1. NO decir «funciona sin conexión» ni «modo offline». No existe cola local
     ni sincronización diferida. Lo que hay es tolerancia a cortes breves.
  2. NO decir «mapa interactivo» ni «pines en el mapa». La app registra GPS y
     abre la dirección en Google Maps; no embebe un mapa.
  3. NO decir «sin duplicados» ni «cero errores».
  4. NO describir cómo funciona la protección de pantalla en segundo plano.
     Solo mencionar que existe.
  5. NO publicar la duración real del proyecto ni la comparación con lo
     planificado. Es dato interno.
-->

# Casos

## Página de listado · `/casos`

**Titular:** Pocos casos, contados completos.

**Entradilla:** Preferimos mostrar un proyecto con sus decisiones difíciles que
una galería de logos sin contexto. Esto es lo que hemos construido y lo que
aprendimos haciéndolo.

### Tarjeta de CONTA

| | |
|---|---|
| Nombre | **CONTA** |
| Tipo | App móvil · Android e iOS |
| Año | 2026 |
| Resumen | La herramienta del cobrador en la calle: cartera del día, registro de abonos con evidencia y cierre de caja, conectada al sistema que la empresa ya tenía |
| Imagen | `/productos/conta/conta-inicio.jpg` (1080 × 1920) |

### Tarjeta de TAELCO

| | |
|---|---|
| Nombre | **TAELCO Systems** |
| Tipo | Sitio web, tienda en línea y panel de gestión |
| Año | 2026 |
| Resumen | De no existir en internet a vender equipos, mostrar su trabajo y administrar todo desde su propio sitio, sin depender de nadie |
| Imagen | `/productos/taelco/taelco-inicio.jpg` (1920 × 1205) |
| Enlace externo | taelcosystems.com |

### Tarjeta de remisión a FixTrack Pro

> No es un caso: es producto propio. Va al final, visualmente distinta.

**Titular:** ¿Buscas nuestro producto propio?

**Texto:** FixTrack Pro no fue un encargo. Lo construimos, lo mantenemos y hay
una empresa operando con él todos los días.

**Enlace:** Conoce FixTrack Pro → `/productos/fixtrack-pro`

---

## Ficha del caso · `/casos/conta`

### Encabezado

**Etiqueta:** App móvil · Android e iOS · 2026

**Titular:** La app del cobrador que trabaja en la calle.

**Entradilla:** CONTA es una aplicación de ventas a crédito y recaudo en
terreno. La usa el asesor que visita decenas de clientes al día, y quien
administra las rutas desde la oficina.

**Imagen:** `/productos/conta/conta-inicio.jpg` (1080 × 1920)

---

### El problema

La empresa ya tenía lo difícil: un sistema en el servidor y un panel web para
administrar. Lo que faltaba era la herramienta de quien está en la calle.

El recaudo en terreno es el flujo de caja de un negocio de ventas a crédito, y
ahí es donde todo se vuelve frágil: el abono que se anota mal, el cliente que
se crea sin respaldo, el dinero que llega a la oficina sin que nadie pueda
reconstruir en qué visita se cobró.

El cobrador necesitaba registrar cada operación **en el momento en que ocurre**
y con evidencia, no horas después y de memoria.

---

### Qué construimos

Una app para Android e iOS desde un solo código, conectada al sistema que la
empresa ya tenía funcionando.

**Su cartera del día.** El cobrador abre la app y ve cuánto tiene por cobrar, a
quién y cuánto lleva recaudado. Con filtros por estado y buscador por nombre.

**Registrar un cobro sin salir de la pantalla.** Anota el abono, llama al
cliente o abre su dirección en Google Maps, y le envía el recibo por WhatsApp
en un toque.

**Crear clientes y créditos con respaldo.** Con foto del documento y ubicación
del lugar, para que cada operación tenga evidencia de dónde y cuándo se hizo.

**Cuadre e informe del día.** El cobrador cierra su caja y ve el resumen de la
jornada antes de entregar.

**Administración de rutas.** Aprobar créditos, ordenar las visitas, controlar
ingresos, gastos y transferencias, y revisar la actividad de cada asesor.

**Seguridad pensada para la calle.** Acceso con clave o huella, y protección
del contenido cuando la app pasa a segundo plano. El celular del cobrador lleva
información financiera de terceros, y eso cambia las reglas.

---

### La decisión difícil

Cuando la app salió a pruebas con cobradores reales, empezaron a aparecer
errores de «Sin conexión» al crear clientes y créditos desde datos móviles — en
celulares que sí tenían señal.

Lo fácil habría sido suponer que era la red del cobrador y pedirle que lo
intentara otra vez. **Pedimos los registros directamente de los celulares en
campo** y miramos qué estaba pasando de verdad.

Lo que cambiamos:

- **Tiempos de espera más generosos**, porque una conexión lenta no es una
  conexión caída
- **Reintento automático ante un corte breve o una falla temporal del
  servidor** — pero nunca ante un error de datos, donde reintentar solo
  empeora las cosas
- **Mensajes que dicen qué pasó de verdad**: sin señal, servidor lento, dato
  repetido. En vez de un «Sin conexión» genérico que dejaba al cobrador
  adivinando delante del cliente

De paso se aceleró el inicio de sesión, que es lo primero que el cobrador ve
cada mañana.

> Una app de recaudo no puede fallar justo cuando el cobrador está frente al
> cliente. Y cuando falla, lo mínimo es que diga por qué.

---

### Dos decisiones que explican cómo trabajamos

**Una incomodidad que dejamos a propósito.**

Al volver a la app después de enviar un recibo por WhatsApp, la app vuelve a
pedir el PIN. Se podía quitar con un cambio pequeño, y decidimos conservarlo:
el celular lleva la cartera de decenas de personas, y la privacidad pesa más
que ahorrar un paso.

Lo que sí arreglamos fue el problema real que había detrás — la lista no se
actualizaba al volver — sin tocar la protección.

**Letra grande sin romper la pantalla.**

Al probar la app con el tamaño de letra del sistema en «extra grande», varias
tarjetas se descuadraban y los nombres se encogían hasta volverse ilegibles.

Fijamos un tope de ampliación del 130% y reforzamos las tarjetas afectadas. Así
quien necesita letra grande la tiene, sin que la app se deforme. Es un detalle
que casi nadie prueba, y que decide si alguien puede usar tu app o no.

---

### Tecnología

- **App:** React Native con Expo, React 19 y TypeScript. Un solo código para
  Android e iOS
- **Del teléfono:** cámara, GPS, huella y almacenamiento seguro
- **Backend:** API en .NET del propio cliente. Nuestro alcance fue la app y la
  coordinación del contrato de datos con su equipo
- **Compilación y distribución:** EAS Build, Google Play y App Store
- **Archivos:** Firebase Storage para fotos de documentos y soportes

---

### Nota de alcance

El proyecto se propuso con cuatro módulos. Se entregó con **más de 25
pantallas**, incluidas las de administración, cuadre del recaudador e informe
diario.

> Esa diferencia enseña algo que aplicamos desde entonces: el alcance se cierra
> por escrito antes de empezar, y lo que se añade después se cotiza aparte. No
> por rigidez — porque un alcance que crece sin acuerdo acaba perjudicando a
> los dos.

---

### Imágenes del caso

Todas en `/productos/conta/`, todas de 1080 × 1920 (vertical, móvil). En este
orden:

1. `conta-inicio.jpg` — pantalla de inicio: por cobrar, total, panel operativo
2. `conta-creditos.jpg` — listado de créditos de la cartera activa
3. `conta-cobros.jpg` — registro de cobros
4. `conta-clientes.jpg` — gestión de clientes

> La quinta imagen queda fuera: tiene un botón cortado y texto borroso. En una
> página que vende calidad técnica, un defecto de renderizado trabaja en contra.

**Alt descriptivos**, no «captura de pantalla». Describe qué se ve.

---

### Cierre de la ficha

**Titular:** ¿Tienes un proceso que ocurre fuera del escritorio?

**Texto:** Si tu equipo necesita registrar algo en el momento en que pasa —en
campo, en ruta, en casa del cliente— hablemos. El diagnóstico es gratuito.

**Botón:** Pide un diagnóstico → `/contacto`

---
---

## Ficha del caso · `/casos/taelco`

<!--
⚠️ RESTRICCIONES DE VERACIDAD — de obligado cumplimiento:

  1. NO decir «pagos en línea», «pasarela de pagos» ni «checkout». Wompi está
     en integración. El carrito genera el pedido; el pago se acuerda aparte.
  2. NO nombrar a ningún cliente final de TAELCO. El portafolio los describe
     por sector y municipio, nunca por nombre.
  3. NO publicar métricas. GA4 lleva midiendo desde septiembre pero los datos
     no se han consultado. No hay cifras.
  4. El proyecto está en cierre de fase 1. No afirmar que está terminado.
-->

### Encabezado

**Etiqueta:** Sitio web, tienda y panel de gestión · 2026

**Titular:** Seis años de trabajo que no se veían en ninguna parte.

**Entradilla:** TAELCO Systems instala y mantiene portones automáticos, control
de acceso y sistemas eléctricos en el área metropolitana de Bucaramanga. Tenía
clientes corporativos, dos cuadrillas técnicas y seis años de oficio. En
internet, no existía.

**Imagen:** `/productos/taelco/taelco-inicio.jpg` (1920 × 1205)
**Enlace:** Ver el sitio → taelcosystems.com

---

### El problema

Sin sitio web, sin dominio, sin correo corporativo. Su presencia digital era una
página de Facebook con el nombre de uno solo de sus servicios.

Eso costaba en tres frentes:

**Las ventas de equipos empezaban de cero cada vez.** Quien buscaba un motor
para portón o un lector biométrico no encontraba catálogo, precios ni fichas
técnicas. Cada consulta era una conversación de WhatsApp desde el principio.

**La credibilidad con empresas.** Para un cliente corporativo, una empresa sin
sitio ni correo propio parece más pequeña de lo que es. El trabajo serio
—subestaciones, redes contra incendio, tableros eléctricos— no se veía en
ningún sitio.

**La dependencia.** Cualquier cambio de contenido iba a depender de un
desarrollador.

---

### Qué construimos

El encargo inicial era una tienda en línea. En el camino quedó claro que el
negocio es **híbrido**: la mayor parte de los ingresos viene de servicios
técnicos locales, y la mayoría de los clientes no compra en el carrito — escribe
por WhatsApp.

Así que no se construyó una tienda. Se construyeron tres cosas.

**Una tienda** con catálogo por categorías y marcas, fichas técnicas
descargables y selector de modelo con precio y existencias por variante. Los
equipos industriales van «bajo cotización», sin precio público y con solicitud
directa. Se puede pedir sin crear cuenta.

**Una vitrina de servicios**: seis páginas, cada una con su galería de trabajos
reales y los proyectos relacionados. Y un portafolio donde cada proyecto se
cuenta como caso — el problema, la solución y las fotos del antes y el después.

**Un panel para que TAELCO se maneje solo.** Cargan y editan productos con sus
fotos, modelos y fichas en PDF. Publican proyectos y fotos de trabajo en la
página del servicio que corresponde, el mismo día que terminan. Gestionan
pedidos, cotizaciones y mensajes, y contactan al cliente por WhatsApp o correo
con un clic.

Además: dominio y correos corporativos, avisos por correo de cada pedido,
ficha de Google Business corregida y el sitio verificado en Search Console.

**Imágenes** (todas en `/productos/taelco/`, 1920 × 1205 salvo donde se indique):

1. `taelco-producto.jpg` — ficha de producto con selector de modelo, precio y
   existencias
2. `taelco-servicio.jpg` — página de un servicio con su galería de trabajos
3. `taelco-galeria.jpg` — galería de trabajos reales dentro de una página de
   servicio (no es el portafolio de proyectos; ese es `taelco-proyecto.jpg`)
4. `taelco-panel-formulario.jpg` (1920 × 1151) — el panel: formulario de
   producto con sus variantes. Es la prueba visual de la independencia que se
   describe más abajo
5. `taelco-panel-galeria.jpg` (1920 × 1151) — el panel: módulo de galería por
   servicio
6. `taelco-movil.jpg` (720 × 1608, vertical) — el sitio en celular

---

### La decisión difícil

**Medir WhatsApp, no solo el carrito.**

Una tienda se mide por ventas en línea. Pero en TAELCO la mayoría de los
clientes escribe por WhatsApp, y si solo medíamos el carrito, la analítica iba a
decir que el sitio no generaba clientes — y eso habría sido falso.

Cada botón de WhatsApp y de llamada registra **desde qué página** se pulsó. Y
los mensajes que llegan desde un anuncio se marcan con una referencia, para que
TAELCO pueda saber, en su propio WhatsApp, qué conversaciones vinieron de la
publicidad.

> Medir lo que de verdad pasa es más difícil que medir lo que el sistema trae
> de fábrica. Y es la diferencia entre saber si la inversión funciona o no.

---

### Dos decisiones que explican cómo trabajamos

**Independencia antes que velocidad.**

Cargar los primeros productos directamente en la base de datos era más rápido, y
así se hizo al principio. Pero dejaba a TAELCO dependiendo de nosotros para
cambiar un precio.

Se decidió construir el panel completo —productos, proyectos y galería— aunque
eso retrasara otras partes del proyecto. Un sitio que el cliente no puede
actualizar envejece en semanas.

**Lo que no se publica.**

Varios de los trabajos más fuertes de TAELCO son para contratistas de grandes
empresas. Establecimos como regla que **ningún cliente se nombra sin
autorización escrita**, y que las fotos se recortan para no mostrar placas,
caras ni logotipos.

El portafolio cuenta el trabajo —«una subestación eléctrica en Floridablanca»—
sin exponer a nadie. Es la misma regla que aplicamos con nuestros propios
clientes.

**Imagen:** `/productos/taelco/taelco-proyecto.jpg` (1920 × 1205) — un proyecto
contado como caso, sin nombrar al cliente final

---

### Tecnología

- **Frontend:** Next.js 16 con App Router, React 19, TypeScript, Tailwind CSS 4
- **Backend:** Server Actions, con validación de precios y existencias en el
  servidor
- **Base de datos:** Supabase — PostgreSQL con seguridad a nivel de fila,
  almacenamiento de imágenes y documentos, y acceso al panel por enlace mágico
- **Infraestructura:** Vercel con despliegue continuo desde GitHub
- **Otros:** Resend para los correos, Google Analytics 4 con Consent Mode,
  Search Console y Google Business Profile

> Es el mismo stack con el que está construido este sitio. No vendemos una cosa
> y usamos otra.

---

### Cierre de la ficha

**Titular:** ¿Tu empresa no se ve en internet como es?

**Texto:** Si llevas años haciendo buen trabajo y no se nota en ninguna parte,
el diagnóstico es gratuito. Revisamos qué tienes y te decimos por dónde empezar.

**Botón:** Pide un diagnóstico → `/contacto`

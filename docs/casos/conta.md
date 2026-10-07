# CONTA — App móvil de recaudo en campo

> **Cómo leer esta ficha.** Todo lo que está escrito sin marca sale de la propuesta firmada, del código del proyecto o del historial de trabajo, y está verificado. Lo que marca **⚠️ POR COMPLETAR** es información que solo tú o el cliente tienen; no la inventé. Donde no hay dato, dice «no medido», como pide la plantilla.

## Ficha

| Campo | Valor |
|---|---|
| Cliente | CONTA («CONTA: Ventas a Crédito»). ⚠️ POR COMPLETAR: razón social o nombre con el que el cliente quiere aparecer |
| Sector | Ventas a crédito y recaudo de cartera en campo |
| Tamaño del cliente | No medido. La propuesta habla de «asesores» y «líderes comerciales» en ruta, sin cifra. ⚠️ POR COMPLETAR: n.º aproximado de cobradores |
| Tipo de proyecto | App móvil (Android e iOS desde un solo código) |
| Duración | Planificada: 6 a 9 semanas. Real: unos 5 meses (propuesta del 3 de marzo de 2026; primer commit el 15 de marzo; última funcionalidad el 10 de agosto de 2026), incluidas las pruebas en campo y los ajustes posteriores |
| Año | 2026 |
| ¿Sigue activo? | Sí, en uso por cobradores en campo. Publicación en tiendas en trámite: el compilado de Android (.aab) está entregado; el de iOS depende de que el cliente active su cuenta de Apple Developer |
| ¿Permiso para publicar con nombre? | Pendiente de pedir confirmación. La propuesta (cláusula 5.E) ya pacta que el cliente autoriza figurar como «Caso de Éxito Oficial», con su logo y un breve testimonio de la gerencia, **condicionado a la entrega y el despliegue satisfactorios**. Hoy falta la publicación en tiendas |
| URL pública | Ninguna todavía (pendiente de publicación en Google Play y App Store) |

---

## 1. El problema, antes de ti

La empresa ya tenía un sistema en el servidor (un backend en .NET) y un panel web administrativo. Lo que les faltaba era la herramienta de quien está en la calle: el cobrador que visita a decenas de clientes al día y que necesita registrar cada abono, crear clientes y créditos nuevos, y rendir cuentas al cierre, todo con evidencia. La propuesta lo plantea así: el recaudo en terreno es el flujo de caja vital de la empresa, y el riesgo está en los errores de digitación, el fraude y la falta de trazabilidad de lo que pasa en la calle.

⚠️ POR COMPLETAR (esto es lo que más vende y no lo tengo):
- ¿Cómo registraban antes los cobradores? (cuaderno, WhatsApp, otra app, Excel)
- ¿Cuánto tardaban en cuadrar el día y qué se les perdía o descuadraba?
- Una frase literal de Don Javier describiendo el problema. Ejemplo del tipo de frase que sirve: «los cobradores me entregaban la plata y yo no sabía en qué cliente se había cobrado».

## 2. Por qué te buscaron a ti

⚠️ POR COMPLETAR: cómo llegaron a InnovaWebb (referido, búsqueda, conocido) y quién tomó la decisión.

Lo que pedían al principio, según la propuesta: una app móvil nativa de recaudo en terreno, para Android e iOS, conectada al backend que ya tenían, con cuatro módulos: acceso seguro, rutas y geolocalización, registro de cobros con evidencia, y sincronización.

Lo que acabaron teniendo: la propuesta describía cuatro módulos; la app entregada tiene más de 25 pantallas, incluidas las de administración (aprobación de créditos, rutas, transferencias, ingresos y gastos, actividad), cuadre del recaudador e informe diario.

## 3. Qué construiste

CONTA es la app que usa el cobrador en la calle para manejar su ruta de ventas a crédito desde el celular, y la que usa quien administra para controlar lo que pasa en las rutas.

- **Su cartera del día:** ve cuánto tiene por cobrar, a quién y cuánto lleva recaudado, con filtros por estado (al día, atrasado) y buscador por nombre.
- **Registrar un cobro:** el cobrador anota el abono, llama al cliente o abre su dirección en el mapa desde la misma pantalla, y envía el recibo al cliente por WhatsApp en un toque.
- **Crear clientes y créditos nuevos:** con la foto del documento y la ubicación del lugar, para que quede respaldo de cada operación.
- **Cuadre e informe del día:** el cobrador cierra su caja y ve el resumen de su jornada.
- **Administración:** aprobar créditos, organizar el orden de visita de los clientes en la ruta, controlar ingresos, gastos y transferencias, y revisar la actividad.
- **Seguridad:** acceso con clave o huella, y protección del contenido cuando la app pasa a segundo plano, porque el celular del cobrador lleva información financiera de terceros.

## 4. La decisión difícil

**Que la app aguante la calle.** Una app de recaudo no puede fallar justo cuando el cobrador está frente al cliente, y en la calle la señal de datos va y viene. Cuando la app salió a pruebas con cobradores reales, empezaron a aparecer errores de «Sin conexión» al crear clientes y créditos con datos móviles, aun cuando el celular sí tenía señal.

En lugar de suponer, pedimos registros directamente de los celulares en campo y ajustamos cómo la app habla con el servidor:
- Tiempos de espera más generosos para conexiones lentas.
- Reintento automático ante un corte breve o una falla temporal del servidor, pero **no** ante un error de datos, donde reintentar solo empeoraría las cosas.
- Mensajes que dicen qué pasó de verdad (sin señal, servidor lento, dato repetido) en vez de un «Sin conexión» genérico que dejaba al cobrador adivinando.

De paso se aceleró el inicio de sesión, que era lo primero que el cobrador veía cada mañana.

**Otras dos decisiones de criterio** (úsalas si necesitas más material):
- **Una fricción que se mantuvo a propósito.** Al volver a la app después de enviar un recibo por WhatsApp, la app vuelve a pedir el PIN. Se podía eliminar con un cambio pequeño y se decidió conservarla: la privacidad de la cartera pesa más que ahorrar un paso. En su lugar se resolvió el problema real (la lista no se actualizaba al volver) sin tocar la protección.
- **Letra grande sin romper la pantalla.** Al probar con el tamaño de letra del sistema en «extra grande», varias tarjetas se descuadraban y los nombres se encogían hasta ser ilegibles. Se fijó un tope de ampliación (130 %) para respetar a quien necesita letra grande sin deformar la app, y se reforzaron las tarjetas afectadas.

## 5. El resultado

- Métrica antes: no medido
- Métrica después: no medido
- En cuánto tiempo: no medido
- Cómo se midió: no medido

Resultado cualitativo verificable:
- La app está en uso con cobradores en campo, y se afinó con registros reales de sus celulares.
- El compilado de producción para Android está entregado y la ficha de las tiendas está lista; iOS espera la cuenta de Apple Developer del cliente.
- Se entregó con más de 25 pantallas frente a los 4 módulos de la propuesta.

⚠️ POR COMPLETAR (para tener un número real, pídelo así):
- A Jaime (backend): cuántos cobradores activos usan la app, y cuántos abonos, clientes y créditos se han registrado desde el lanzamiento. Es un conteo que él puede sacar de la base de datos.
- A Don Javier: cuánto tardaba el cuadre del día antes y cuánto ahora, aunque sea una estimación suya.

## 6. Qué dijo el cliente

No hay testimonio registrado todavía. La propuesta (cláusula 5.E) ya contempla un «breve testimonio de la gerencia».

Sugerencia: pídelo cuando la app esté publicada en las tiendas, porque la autorización está condicionada al despliegue. Mensaje corto para Don Javier:

> Don Javier, ahora que CONTA ya está en marcha, ¿me regala 2 o 3 líneas contándome cómo les ha cambiado el recaudo? Es lo que quedamos de incluir en el portafolio. Me confirma también que puedo usar el logo de CONTA. ¡Gracias!

## 7. Tecnología usada

- **Frontend:** React Native 0.81 con Expo (SDK 54), React 19 y TypeScript; navegación con expo-router y estilos con NativeWind (Tailwind). Un solo código para Android e iOS. Usa cámara, GPS, huella/biometría y almacenamiento seguro del celular.
- **Backend:** API propia del cliente, en .NET, hecha por su equipo. InnovaWebb se encargó únicamente de la app móvil y de coordinar el contrato de datos con ese equipo. El panel web administrativo (Angular) es del cliente y quedó fuera de alcance.
- **Base de datos:** no consta; la gestiona el equipo del cliente.
- **Infraestructura:** EAS Build (Expo) para compilar la app; Firebase Storage para las fotos de documentos y soportes; distribución por Google Play y App Store (en trámite).
- **Otros servicios:** recibos enviados por WhatsApp con el menú de compartir del sistema; Google Maps para abrir la dirección del cliente mediante enlace.

## 8. Imágenes disponibles

| Archivo | Qué muestra | ¿Datos sensibles? |
|---|---|---|
| `Imagen-Mockupt-CONTA.png` | Portada con logo y pantalla de inicio: por cobrar, total a cobrar, pagos recibidos y el panel operativo | No, datos de prueba |
| `Imagen-Mockupt-CONTA-2.png` | «Control Operativo»: listado de créditos de la cartera activa, con filtros de estado y buscador | Datos de prueba aparentes (nombres, teléfonos tipo 300000000). Confirma que ningún nombre sea de un cliente real |
| `Imagen-Mockupt-CONTA-3.png` | «Registro de Cobros»: registrar abono con llamar, ver fotos, ubicación y envío de recibo | Igual que la anterior |
| `Imagen-Mockupt-CONTA-4.png` | «Gestión de Clientes»: directorio con llamada y WhatsApp por cliente | Igual que la anterior |
| `Imagen-Mockupt-CONTA-5.png` | «Herramientas Avanzadas»: registrar movimiento con foto de soporte y menú de configuración | Igual. Además el botón «Guardar Mo…» sale cortado y el texto de fondo se ve borroso: conviene retocarla antes de publicar |
| `conta-app/assets/images/Logo_CONTA.png` | Logo de la app | Uso del logo cubierto por la cláusula 5.E, una vez confirmada |

Faltan: una captura o video real de la app en uso (con permiso del cobrador) y una foto del cobrador en ruta, si el cliente la autoriza. Los mockups muestran una barra inferior (Inicio, Nuevo, Rutas, Reportes): confirma que coincide con la versión final antes de publicarlos.

## 9. Pendientes

- [ ] Pedir permiso al cliente para publicar (confirmar por escrito la cláusula 5.E, idealmente tras la publicación en tiendas)
- [ ] Acordar con qué nombre aparece el cliente (CONTA o su razón social)
- [ ] Anonimizar o confirmar como ficticios los datos de las capturas
- [ ] Conseguir la métrica de resultado (conteo con Jaime, tiempo de cuadre con Don Javier)
- [ ] Conseguir testimonio
- [ ] Completar las secciones 1 y 2 (cómo trabajaban antes, cómo llegaron)

## 10. Notas internas (no publicar)

Para que la ficha pública no prometa de más:

1. **No afirmes «modo offline».** La propuesta incluía «Sincronización y Modo Offline (Básico)», pero el código no tiene cola local ni sincronización masiva (no hay NetInfo, almacenamiento local persistente ni base local). Lo que existe es tolerancia a cortes breves: reintentos, tiempos de espera y mensajes claros. Si dices «funciona sin internet», no sería cierto. Si el cliente pregunta, cuéntaselo con esa claridad.
2. **No afirmes «mapa interactivo con pines».** La propuesta lo mencionaba; la app no incluye un mapa embebido. Registra la ubicación GPS en cobros, clientes y créditos, y abre la dirección del cliente en Google Maps.
3. **No afirmes «sin duplicados» ni «cero errores».** El caso del crédito duplicado en aprobaciones (MARTHA MORALES) sigue sin cerrarse: falta que Jaime confirme loanIds y fechas para saber si fue un reintento nuestro o un duplicado del backend.
4. **No publiques el detalle del camuflaje de pantalla.** La sección 3 solo dice «protección del contenido en segundo plano». Cómo funciona exactamente esa protección es parte de lo que la hace útil, y es decisión del cliente si se cuenta.
5. **La duración real (~5 meses) supera la planificada (6 a 9 semanas).** Está en la ficha porque la plantilla pide honestidad. Si prefieres no publicar la cifra, el dato interno vale igual para calibrar cotizaciones futuras.
6. **La propuesta incluye un subsidio comercial a cambio del caso de éxito.** No va en la ficha pública, pero conviene tenerlo presente al pedir el permiso: el cliente ya se comprometió a esto.
7. **El cliente evalúa cambiar de backend.** Es información comercial del cliente: no la menciones en la ficha. Si se concreta, sería un segundo capítulo del caso.

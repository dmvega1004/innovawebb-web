<!--
BORRADOR — Primer artículo del blog

Claude Code lo convierte en MDX. La prosa la redacta él; lo que NO puede
cambiar son las cifras.

⚠️ RESTRICCIONES DE VERACIDAD:

  1. Todas las cifras de este archivo son mediciones reales de
     innovawebb.com, hechas entre el 17 y el 19 de octubre de 2026. NO
     redondear, NO inventar, NO añadir ninguna que no esté aquí.
  2. NO prometer que el umbral es exactamente 14.600 bytes en todos los
     servidores. Es el valor habitual (10 segmentos × 1.460), pero depende
     de la configuración. Decirlo así.
  3. NO decir que esto mejora el posicionamiento. Mejora el tiempo de
     carga, que es otra cosa.
  4. El artículo describe la red simulada de Lighthouse. En una red real
     el coste varía con la latencia. Decirlo.
  5. NO nombrar clientes. Los ejemplos son de innovawebb.com.
-->

# Un kilobyte de más cuesta 150 milisegundos

**Descripción (meta):** Por qué el rendimiento web no es una curva suave
sino una escalera, cómo encontramos el escalón en nuestro propio sitio y
cómo medirlo en el tuyo.

**Para quién:** desarrolladores. Es un artículo técnico y no intenta vender
nada.

---

## La idea

El rendimiento web parece una curva: cada byte que añades cuesta un poco
más. No es así. **Tiene escalones**, y uno de ellos está en los primeros
14,6 kilobytes del documento.

## 1 · Qué pasa cuando pides una página

Cuando el navegador pide un documento, el servidor **no lo manda todo de
golpe**. TCP arranca con cautela: envía unos diez segmentos —en torno a
**14.600 bytes**— y se detiene a esperar confirmación antes de continuar.

Se llama **ventana de congestión inicial**, y existe para no saturar redes
que el servidor todavía no conoce.

La consecuencia:

```
Documento de 13.745 bytes   →   cabe   →   1 viaje de ida y vuelta
Documento de 14.871 bytes   →   no cabe →   2 viajes
```

Ese segundo viaje cuesta una latencia completa. En la red simulada que usa
Lighthouse, **150 milisegundos**.

> El valor de 10 segmentos es el habitual, pero depende de la configuración
> del servidor. Mídelo, no lo supongas.

## 2 · Cómo lo encontramos

No lo buscábamos. Añadimos datos estructurados en JSON-LD a un sitio de
nueve páginas y una de ellas bajó de 97 a 96 en Lighthouse.

Un punto es ruido. Lo que no era ruido fue esto: **el FCP y el LCP subieron
exactamente 150 ms**. No «unos 150». Exactamente.

Datos de la página, `/casos/taelco`, medidos con 10 pasadas intercaladas
entre los dos builds:

| | Antes | Después |
|---|---|---|
| Tamaño del documento | 13.745 B | 14.871 B |
| Lighthouse (mediana) | 97 | 96 |
| FCP y LCP | — | **+150 ms** |

Esa exactitud es lo que convierte una sospecha en una explicación. Un
kilobyte de JSON-LD había cruzado la línea.

## 3 · La prueba de verdad: predecir

Una explicación que solo explica lo que ya pasó no vale nada. Hay que
pedirle que prediga.

Dos días después construimos una página nueva. **Antes de desplegarla**
estimamos su tamaño comprimido y predijimos que quedaría por debajo del
umbral, y por tanto con el FCP bajo.

| | |
|---|---|
| Estimado antes de desplegar | 13.680 B |
| **Real, medido en producción** | **13.663 B** |
| Error | **17 bytes** |

Y el comportamiento observado, en mediciones independientes de las que
originaron la hipótesis:

| Página | Tamaño | FCP |
|---|---|---|
| La nueva (bajo el umbral) | 13.663 B | **0,75 s** |
| `/servicios` (sobre el umbral) | 15.708 B | **0,90 s** |

150 milisegundos otra vez.

## 4 · Cómo medirlo en tu sitio

El tamaño que cuenta es **el documento comprimido más las cabeceras**, tal
como lo sirve tu servidor de producción. No el del archivo en disco.

```bash
curl -s -o /dev/null -w "%{size_download} %{size_header}\n" \
  -H "Accept-Encoding: br" \
  https://tu-sitio.com/una-pagina
```

Suma los dos números y compáralo con 14.600.

### Dos trampas

**El gzip local no es el Brotli de tu CDN.** Comprimen distinto. Nosotros
calibramos la diferencia contra cuatro páginas reales y salió un factor de
**1,06 a 1,07** sobre `brotli -q 4`. Ese factor es nuestro; calcula el tuyo.

**En React Server Components todo cuenta casi dos veces.** El contenido
viaja en el HTML y otra vez en los datos de hidratación. Un bloque de 1.100
bytes pesa cerca de 2.200.

## 5 · Qué hacer con esto

**No es «haz páginas pequeñas».** Es otra cosa, y más útil:

> Lo que importa no es **cuánto** añades, sino **si cruzas la línea**.

Añadir 3 KB a una página de 8.000 bytes no cuesta nada. Añadir 300 bytes a
una de 14.500 cuesta un viaje entero.

Por eso conviene saber de qué lado está cada página **antes** de escribir en
ella. Y por eso una página que ya está por encima del umbral no se encarece
por crecer un poco más: el viaje extra ya lo estaba pagando.

Una última cosa: esto mejora el **tiempo de carga**, no el posicionamiento.
Son cosas distintas y conviene no confundirlas.

---

<!--
NOTAS PARA QUIEN LO CONSTRUYA

- Bloques de código: bash y texto plano. Ambos con resaltado.
- Las tablas son parte del argumento, no decoración.
- Tono: técnico, primera persona del plural, sin vender nada. El lector es
  un desarrollador y lo nota si le intentan colocar algo.
- Longitud objetivo: entre 900 y 1.300 palabras. Es un hallazgo concreto,
  no un tratado.
-->

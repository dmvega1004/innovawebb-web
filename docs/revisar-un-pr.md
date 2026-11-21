# Cómo revisar un PR

**Para qué existe:** para que ningún PR llegue a `main` sin que lo hayas
revisado y entendido. Fusionar en `main` **es publicar en producción**:
Vercel despliega innovawebb.com cada vez que `main` cambia.

Se recorre en el orden de las pestañas del PR en GitHub. La revisión
completa de un sprint normal lleva entre 20 y 40 minutos. Si un PR es tan
grande que no cabe en ese tiempo, el problema es el PR, no la revisión.

---

## 1 · Overview: ¿es lo que pediste?

- [ ] **La descripción contra tu prompt.** Busca dos cosas: lo que pediste
      y no está, y lo que está y **no pediste**. Lo segundo es lo más
      común y lo más peligroso
- [ ] **El tamaño (`+N −N`) cuadra con el encargo.** Un sprint «que no
      cambia nada visible» con miles de líneas es una alerta
- [ ] **Las casillas pendientes de la descripción están marcadas.** Son
      las tuyas. No se fusiona con casillas sin marcar

## 2 · Commits: ¿cuenta una historia?

- [ ] Cada commit hace **una sola cosa**, con mensaje en español y su
      prefijo (`feat:`, `fix:`, `docs:`, `chore:`…)
- [ ] Para estudiar, **abre cada commit por separado**: lees el sprint en
      el orden en que se construyó, no todo revuelto

## 3 · Files changed: la revisión de verdad

**Primero la lista de archivos, antes que el código.** ¿Hay alguno que no
esperabas?

| Si ves… | Pregunta |
|---|---|
| `package.json` o `pnpm-lock.yaml` | ¿Entró una dependencia nueva? AGENTS.md exige preguntar antes |
| `.env`, claves, `sb_secret`, `re_`, `postgresql://` | Nunca deben aparecer. **Se detiene todo** |
| `NEXT_PUBLIC_` junto a algo secreto | Esa variable acaba en el navegador de cualquiera |
| Archivos en `docs/` que no pediste | Es tu material de estudio, no se toca sin pedirlo |
| `"use client"` arriba de una página entera | Debe ir en el componente más pequeño posible |
| `any`, `<img>`, `<a href>` interno, colores fuera de la paleta | Violan las convenciones de AGENTS.md |
| `console.log` / `console.error` con nombre, correo o mensaje | Datos personales en los logs de Vercel |
| Textos visibles con «usted» o «soluciones digitales» | El sitio tutea, y el tono está definido |
| Una migración nueva en `supabase/migrations/` | ¿Activa RLS? ¿Da permisos solo a quien los necesita? |

**Luego archivo por archivo.** La regla es la del método: **si no puedes
explicar una línea, no está revisada.**

- Para cada línea que no entiendas: pasa el ratón sobre ella, pulsa el
  **+** azul y escribe tu pregunta. Claude Code lee esos comentarios con
  `gh` y puede contestar o corregir
- Al terminar un archivo, marca **Viewed** para no perder la cuenta
- Si el archivo se parece a uno que ya existe (como `supabase-server.ts` y
  `resend.ts`), ábrelos lado a lado: **las diferencias son lo que
  aprendes**

## 4 · Checks: ¿funciona fuera de tu Mac?

- [ ] **El check de Vercel en verde.** El build pasó en sus servidores, no
      solo en el tuyo
- [ ] **Si cambia algo visible, abre el despliegue de prueba** (botón
      **Preview** junto al título, o el enlace del bot de Vercel). Es una
      copia exacta de lo que llegará a innovawebb.com. Pruébalo:
  - [ ] en el celular (360 px)
  - [ ] en modo oscuro
  - [ ] solo con el teclado (Tab, Enter): el foco se ve siempre
  - [ ] la consola del navegador sin errores ni avisos

## 5 · Fusionar

Nunca con el botón de la web: **díselo a Claude Code** («fusiona el #N»).
Él sigue la regla de AGENTS.md:

```sh
gh pr checks <número>                          # Vercel en verde
gh pr merge <número> --merge --delete-branch   # merge commit, borra la rama
git switch main && git pull                    # tu main local al día
```

Así tu `main` local queda igual que el de GitHub, y la rama del sprint no
se queda colgada.

## 6 · Después de fusionar

- [ ] **Abre el sitio real** y comprueba que lo que cambió está ahí
- [ ] **Si el PR tocó páginas, mide el umbral de los 14.600 bytes contra
      producción**, con el `curl` de AGENTS.md. La cifra que vale es la de
      producción, no la de local
- [ ] **Escribe el apunte del sprint.** El PR fusionado no cierra el
      sprint: lo cierra que puedas explicarlo sin mirar

---

## Si algo no está bien

No fusiones «y lo arreglo después». Deja el comentario en la línea o
escríbeselo a Claude Code, y que lo corrija **en la misma rama**: el commit
nuevo aparece solo en el PR. Lo que entra en `main` roto queda en
producción hasta que alguien lo note, y ese alguien puede ser un cliente.

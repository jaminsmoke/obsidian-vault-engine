---
tags:
  - composio
  - marcos
  - bloques
aliases:
  - Revisión de bloques
---

# 🔎 Revisión de marcos

Parte de [[Marcos]].

> [!success] Estado: sin tareas abiertas
> Revisión contra `src/modules/documents/frames/base/base.ts`, `values.ts`, `collections.ts`, `actions.ts` y `factory.ts` el 6 de diciembre de 2026. Los nueve tipos, el inline y las variables están implementados y documentados; los ejemplos viven en las fichas de [[Conexiones]].

## Estado por tipo

| Tipo | Nota | Estado |
| --- | --- | --- |
| `value` | [[Valores]] | ✅ Formatos, imagen, badge, enlace, JSON, `plain`, `args` y refresco |
| `fields` | [[Campos]] | ✅ Varios campos por llamada, `template`, `relative` e imagen |
| `list` | [[Listas]] | ✅ Plantilla, subtítulo, enlace, límite, lista vacía y paginación |
| `table` | [[Tablas]] | ✅ Columnas, formatos, enlaces, booleanos y paginación |
| `chart` | [[Gráficos]] | ✅ Barras y línea, `labelPath`/`valuePath` |
| `timeline` | [[Cronologías]] | ✅ Fecha relativa, subtítulo y enlace |
| `button` | [[Botones]] | ✅ Lectura/escritura, confirmación, `insert`, `id`, `idPath` y copiar |
| `actions` | [[Acciones]] | ✅ Varios botones con resultado y copiar compartidos |
| `form` | [[Formularios]] | ✅ Campos de texto, número, fecha, select estático o dinámico con paginación y checkbox |

La variante [[Inline]] se pinta en Live Preview y lectura, con `args.*`.

## Completado

- [[Valores]]: `args`, imagen/avatar con tamaño configurable, `plain`, número con decimales, fecha, relativo, booleano, enlace con `hrefPath`, `list` con `item`, `json`, `short`, `line` y `map`.
- [[Inline]]: `composio:` en Live Preview y lectura, con argumentos `args.*` (booleanos y números inferidos) y caché por tool y argumentos.
- [[Campos]]: `args`, rutas anidadas, `template`, `relative`, `image` y ejemplo de repositorio.
- [[Listas]]: `args`, issues filtrados, `path` opcional, límites, lista vacía, enlaces y `pages`/`pageParam`.
- [[Gráficos]]: `chart` en barras y línea, `labelPath`/`valuePath`, `item` como etiqueta y elementos no numéricos ignorados.
- [[Cronologías]]: `timeline` con `datePath` en relativo, `item`, `subtitle` y `link`.
- [[Tablas]]: `args`, `relative`, commits, tabla sin enlaces y paginación con `pages`/`pageParam`/`pageSize` y controles Anterior/Siguiente.
- [[Botones]]: `description`, lectura, inserción, `result: notice`, `variant: danger`, `{{value:id}}`, `idPath` para guardar un campo del resultado y copiar.
- [[Acciones]]: mezcla de lectura/escritura, campos por botón y copiar.
- [[Formularios]]: `label`, `description`, tipos de campo, `default`, `result`, `insert`, `id` y confirmación.
- [[Formularios]]: `optionsFrom` con `pages`/`pageParam`, páginas incompletas, deduplicación y caché por página.
- [[Variables]]: `args`, frontmatter, fecha, selección, variable desconocida y `value:id`.
- [[Refresco y caché]]: modo `open` por defecto, alcance de `refresh`, `interval` con `ttl: 0`, `manual` con `ttl` y caché en memoria.
- [[Conexiones]]: cada ficha es un ejemplo completo con tools, marcos compatibles y limitaciones; GitHub queda cubierto de Usuario a Actividad, incluido [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]].

## Verificación

Comprobado en Obsidian, no solo en compilación:

- Inline con `args.*`: estrellas de un repositorio concreto.
- `chart`: barras con valores reales y cifras formateadas.
- `timeline`: commits con enlace, fecha relativa y autor en una línea.
- Copiar: aviso «Resultado copiado.» y JSON en el portapapeles.
- Canvas: los nodos de archivo abren [[Revisión de marcos]] y [[Marcos]].
- Las menciones a `` `composio:` `` sin opciones ya no muestran error.
- Escritura controlada: comentario creado y borrado en un repo privado, con `idPath`; el 404 posterior se pinta como error.

## Descartados

- **Pestañas/acordeón** para agrupar marcos: añade complejidad de estado sin aportar frente a una nota bien organizada.
- **Base (`.base`)** para esta revisión: exigiría propiedades en cada nota y es una tabla; el roadmap se lee mejor como lista en markdown más el canvas.

## Limitaciones asumidas

No son tareas pendientes; son decisiones de diseño:

- **Live Preview** solo renderiza los marcos visibles al hacer scroll; los de fuera de pantalla se cargan al hacerse visibles.
- **Inline** no resuelve variables ni acepta `refresh`/`ttl`; los `args.*` son literales, planos y sin espacios.
- **`id` en colecciones** guarda el número de elementos; en `value`/`fields`, el texto mostrado. En acciones guarda el JSON completo salvo que uses `idPath`.
- **Timeline** no reordena: pinta en el orden que devuelve la tool.

## Formato de esta revisión

- Esta nota es la fuente de verdad: buscable, enlazable y versionable en git.
- `Revisión de marcos.canvas` es el tablero visual del mismo estado: completado, descartados y limitaciones.
- No se usa una Base (`.base`): para un roadmap, la lista en markdown más el canvas es más clara.

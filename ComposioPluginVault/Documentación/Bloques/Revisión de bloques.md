---
tags:
  - composio
  - bloques
---

# 🔎 Revisión de bloques

Parte de [[Bloques]].

> [!summary] Qué falta, nota a nota
> Revisión contra `src/blocks/renderer.ts` el 6 de diciembre de 2026. Separa ejemplos que faltan de opciones ya implementadas y de tipos nuevos.

## Nota a nota

### Valores

- Ya documentado: `tool`, `path`, `template`, formatos, `prefix`/`suffix`, `decimals`, `hrefPath`, `map` e `id`.
- Falta explicar `args`, que es lo que permite pasar `owner`, `repo`, `per_page`, etc.
- Faltan ejemplos de `number` con decimales, `date`, `boolean`, `json` y `list` con `item`.
- Falta un ejemplo de `hrefPath` (texto distinto de la URL) y de `map` con varios colores.

### Campos

- Falta `args` y un ejemplo con `path` anidado (`user.login`) y con `template`.
- Faltan ejemplos de `hrefPath` y `map`; el bloque solo muestra un caso plano.
- Aclarar que `props` no admite `item` ni arrays: para eso está [[Listas]].

### Listas

- Falta `args`, `label`, `refresh`, `ttl` e `id`; solo se dice que comparte caché con `value`.
- Faltan ejemplos con el array en la raíz (sin `path`), sin `link`/`subtitle`, con `empty` y con `limit` bajo.
- Aclarar el límite por defecto (50) además del máximo (200).

### Tablas

- Falta `args`, `label`, `refresh`, `ttl`, `id` y un ejemplo sin enlaces.
- Faltan ejemplos de `format: short` (SHA) y `format: line` (primera línea), y de tabla vacía.
- Aclarar que `columns.link: true` necesita el `link` del bloque.

### Botones

- Falta documentar `description`, que se usa como tooltip y texto en [[Acciones]].
- Faltan ejemplos de botón de lectura, `insert: end`, `result: notice` y encadenar `id` con `{{value:id}}`.
- Aclarar que `variant` solo distingue `danger`; el resto usa el botón principal.

### Acciones

- Falta un ejemplo con botones de lectura y escritura mezclados, uno `danger` y `description`.
- Aclarar que cada botón tiene sus propios `args`, `result`, `insert` e `id`; no hay `args` en el bloque.

### Formularios

- Falta documentar `description`, `label` (título y confirmación), `result`, `insert` e `id`.
- Faltan ejemplos de `select`, `checkbox`, `number`, `textarea`, `default` y campo obligatorio vacío.
- Aclarar que los valores escritos tienen prioridad sobre `args` y que la escritura pide confirmación.

### Variables

- Falta aclarar el límite: solo se resuelven en `args`; las plantillas `item`, `subtitle`, `link` y `template` usan campos del dato, no variables de la nota.
- Falta un ejemplo con `{{frontmatter.clave}}`, `{{date}}` y `{{selection}}`.
- Aclarar que una variable desconocida se deja tal cual y que `{{value:id}}` vive en la sesión del plugin.

### Refresco y caché

- Falta el modo por defecto (`open`), el mínimo de 30 s y que `refresh` solo afecta a `value`, `fields`, `list` y `table`.
- Faltan ejemplos combinando `refresh: interval` con `ttl: 0` y con `refresh: manual`.
- Aclarar que la caché de bloques es en memoria, separada de las cachés en disco del catálogo y las tools.

### Ejemplos

- Faltan ejemplos de `fields`, `table`, `form`, `insert`, `result: notice` y variables de nota.
- Faltan formatos de `value`: `number`, `date`, `boolean`, `json` y `list`.
- El aviso de estado de escritura conviene actualizarlo cuando cambie el permiso por defecto.

## Tipos que faltan

- **Imagen/avatar** como formato de `value` (`format: image` + `hrefPath`): bajo esfuerzo y muy útil para APIs con fotos.
- **Fecha relativa** (`hace 2 días`) como formato de tabla y campos: bajo esfuerzo, mejora tablas de actividad.
- **Botón de copiar** en resultados de `button`, `form` y `actions`: no es un tipo, pero falta en la UI.
- **Gráfico** (`chart`: barras o línea) para arrays numéricos: esfuerzo medio; útil para estrellas, uso o cuotas.
- **Timeline** para actividad con fechas: esfuerzo medio; `list` con subtítulo ya cubre casi todo.
- **Pestañas/acordeón** para agrupar bloques: descartado por ahora; añade complejidad de estado.

## Prioridad sugerida

1. Completar ejemplos y `args` en las notas existentes.
2. `format: image` y fechas relativas.
3. Botón de copiar en resultados.
4. Gráfico, solo si aparece un caso de uso claro.

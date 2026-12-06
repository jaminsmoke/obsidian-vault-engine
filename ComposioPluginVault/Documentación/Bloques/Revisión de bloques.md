---
tags:
  - composio
  - bloques
---

# 🔎 Revisión de bloques

Parte de [[Bloques]].

> [!summary] Estado tras completar args y formatos
> Revisión contra `src/blocks/renderer.ts` el 6 de diciembre de 2026. `args` está documentado en [[Valores]], [[Campos]], [[Listas]] y [[Tablas]]; `format: image` y `format: relative` ya están implementados.

## Completado

- [[Valores]]: `args`, imagen/avatar con tamaño configurable, `plain` sin tarjeta, variante inline `composio:` (vista de lectura), número con decimales, fecha, booleano, enlace con `hrefPath`, `list` con `item`, `json` y `map`.
- [[Campos]]: `args`, rutas anidadas, `template`, `relative` y un ejemplo de repositorio.
- [[Listas]]: `args`, ejemplo de issues filtrados, `path` opcional, límites y lista vacía.
- [[Tablas]]: `args`, `relative`, ejemplo de commits y tabla sin enlaces.

## Pendiente por nota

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

- **Botón de copiar** en resultados de `button`, `form` y `actions`: no es un tipo, pero falta en la UI.
- **Gráfico** (`chart`: barras o línea) para arrays numéricos: esfuerzo medio; útil para estrellas, uso o cuotas.
- **Timeline** para actividad con fechas: esfuerzo medio; `list` con subtítulo ya cubre casi todo.
- **Pestañas/acordeón** para agrupar bloques: descartado por ahora; añade complejidad de estado.

## Prioridad sugerida

1. Completar [[Botones]], [[Acciones]], [[Formularios]] y [[Variables]].
2. Actualizar [[Ejemplos]] con los formatos ya disponibles.
3. Botón de copiar en resultados.
4. Gráfico, solo si aparece un caso de uso claro.

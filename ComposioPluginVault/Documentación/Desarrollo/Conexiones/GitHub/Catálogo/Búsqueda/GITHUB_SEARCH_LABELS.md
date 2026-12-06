---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_LABELS"
nombre: "Search labels"
familia: "Búsqueda"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
---

# Search labels

Tool `GITHUB_SEARCH_LABELS` · lectura · Búsqueda.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `form`
- **Recomendado**: `table` con nombre, color y descripción
- **Limitaciones**: Necesita `repository_id` numérico, no `owner`/`repo`. Puedes obtenerlo con `GITHUB_GET_A_REPOSITORY` (`id`). Los resultados van en `items`.

## Etiquetas de un repositorio

```composio
type: table
tool: GITHUB_SEARCH_LABELS
path: items
label: Etiquetas
limit: 10
empty: Sin etiquetas.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Color
    path: color
  - label: Descripción
    path: description
args:
  repository_id: 1480195604
  q: bug
  per_page: 10
```

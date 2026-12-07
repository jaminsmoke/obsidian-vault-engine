---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_TOPICS"
nombre: "Search topics"
familia: "Búsqueda"
tipo: "lectura"
bloque_recomendado:
  - list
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
aliases:
  - "Search topics"
---

# Search topics

Tool `GITHUB_SEARCH_TOPICS` · lectura · Búsqueda.

## Ficha

- **Bloques compatibles**: `list`, `table`, `value`, `form`
- **Recomendado**: `list` con enlace a la página del topic
- **Limitaciones**: `q` es obligatorio. Los resultados van en `items`; `name` es el identificador y `display_name` puede estar vacío.

## Búsqueda fija

```composio
type: list
tool: GITHUB_SEARCH_TOPICS
path: items
label: Topics
item: "{{name}}"
subtitle: "{{short_description}}"
link: "https://github.com/topics/{{name}}"
limit: 10
empty: Sin topics.
refresh: manual
args:
  q: obsidian
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SEARCH_TOPICS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: q
  label: Consulta
  default: obsidian
  required: true
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 10
```

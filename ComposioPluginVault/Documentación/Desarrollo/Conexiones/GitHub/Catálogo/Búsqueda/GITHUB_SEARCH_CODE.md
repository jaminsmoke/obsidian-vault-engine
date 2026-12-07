---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_CODE"
nombre: "Search code"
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
  - "Search code"
---

# Search code

Tool `GITHUB_SEARCH_CODE` · lectura · Búsqueda.

## Ficha

- **Bloques compatibles**: `list`, `table`, `value`, `form`
- **Recomendado**: `list` para una búsqueda fija; `form` para escribir la consulta
- **Limitaciones**: `q` es obligatorio. Solo busca código indexado y archivos menores de 384 KB; los resultados van en `items`.

## Búsqueda fija

```composio
type: list
tool: GITHUB_SEARCH_CODE
path: items
label: Código del plugin
item: "{{path}}"
subtitle: "{{repository.full_name}}"
link: "{{html_url}}"
limit: 10
empty: Sin resultados.
refresh: manual
args:
  q: composio repo:jaminsmoke/obsidian-composio-tools
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SEARCH_CODE
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: q
  label: Consulta
  default: composio repo:jaminsmoke/obsidian-composio-tools
  required: true
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 10
```

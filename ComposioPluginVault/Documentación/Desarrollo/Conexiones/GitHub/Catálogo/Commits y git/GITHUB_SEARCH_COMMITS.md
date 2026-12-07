---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_COMMITS"
nombre: "Search commits"
familia: "Commits y git"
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
aliases:
  - "Search commits"
---

# Search commits

Tool `GITHUB_SEARCH_COMMITS` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `form`
- **Recomendado**: `table` con mensaje, autor y enlace
- **Limitaciones**: `q` debe incluir texto de búsqueda además de cualificadores. Los resultados van en `items`; solo busca commits indexados.

## Búsqueda de commits

```composio
type: table
tool: GITHUB_SEARCH_COMMITS
path: items
label: Commits encontrados
link: "{{html_url}}"
limit: 10
empty: Sin resultados.
refresh: manual
columns:
  - label: Mensaje
    path: commit.message
    format: line
  - label: Autor
    path: commit.author.name
  - label: Fecha
    path: commit.author.date
    format: date
args:
  q: repo:jaminsmoke/obsidian-composio-tools catalogo
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SEARCH_COMMITS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: q
  label: Consulta
  default: repo:jaminsmoke/obsidian-composio-tools catalogo
  required: true
- key: sort
  label: Ordenar por
  type: select
  options:
  - author-date
  - committer-date
- key: order
  label: Dirección
  type: select
  options:
  - desc
  - asc
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 10
```

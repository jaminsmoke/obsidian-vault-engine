---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_COMMITS_BY_AUTHOR"
nombre: "Search commits by author across repos"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - form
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
  - "Search commits by author across repos"
---

# Search commits by author across repos

Tool `GITHUB_SEARCH_COMMITS_BY_AUTHOR` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para combinar texto y `author:`
- **Limitaciones**: `q` necesita texto de búsqueda; los cualificadores solos no valen. Los resultados van en `items`.

## Consulta

```composio
type: form
tool: GITHUB_SEARCH_COMMITS_BY_AUTHOR
label: Commits por autor
submit: Buscar
description: Busca commits de un autor en uno o varios repositorios.
fields:
  - key: q
    label: Consulta
    default: repo:jaminsmoke/obsidian-composio-tools author:jaminsmoke catalogo
    required: true
  - key: sort
    label: Ordenar
    type: select
    options:
      - author-date
      - committer-date
    default: author-date
  - key: order
    label: Dirección
    type: select
    options:
      - desc
      - asc
    default: desc
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_SEARCH_COMMITS_BY_AUTHOR
  result: notice
  args:
    q: ''
```

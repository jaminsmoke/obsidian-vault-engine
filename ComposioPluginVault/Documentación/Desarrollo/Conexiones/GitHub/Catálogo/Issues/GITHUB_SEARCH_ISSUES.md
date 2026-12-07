---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_ISSUES"
nombre: "Buscar issues"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Buscar issues"
---
# Buscar issues

Tool `GITHUB_SEARCH_ISSUES` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEARCH_ISSUES`
- **Familia**: Issues
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `total_count: 223` y `items: [5]` para `repo:ComposioHQ/composio is:issue bug in:title`; el primero es el #5589, «TAVILY_SEARCH is tagged createHint instead of readOnlyHint».

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Busca issues y pull requests con la sintaxis de búsqueda de GitHub: `repo:`, `is:issue`, `label:`, `author:` y más.

```composio
type: table
tool: GITHUB_SEARCH_ISSUES
path: items
label: Resultados de búsqueda
link: "{{html_url}}"
limit: 10
empty: Sin resultados para esa búsqueda.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
    format: line
  - label: Estado
    path: state
  - label: Autor
    path: user.login
  - label: Creado
    path: created_at
    format: relative
args:
  q: "repo:ComposioHQ/composio is:issue bug in:title"
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_SEARCH_ISSUES
path: total_count
label: Issues encontrados
format: number
suffix: " resultados"
refresh: manual
args:
  q: "repo:ComposioHQ/composio is:issue bug in:title"
  per_page: 5
```

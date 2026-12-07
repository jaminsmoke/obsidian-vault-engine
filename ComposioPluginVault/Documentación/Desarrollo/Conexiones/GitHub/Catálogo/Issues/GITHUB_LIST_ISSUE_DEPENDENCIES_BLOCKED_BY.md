---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKED_BY"
nombre: "Issues que bloquean"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - table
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
  - "Issues que bloquean"
---
# Issues que bloquean

Tool `GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKED_BY` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKED_BY`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `items: []` en el issue 5716, coherente con `issue_dependencies_summary.total_blocked_by: 0`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issues que bloquean a uno dado: los que hay que cerrar antes.

```composio
type: list
tool: GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKED_BY
path: items
label: Bloqueado por
item: "#{{number}} {{title}}"
subtitle: "{{state}}"
link: "{{html_url}}"
limit: 10
empty: Nada bloquea este issue.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKED_BY
path: items
label: Bloqueado por
link: "{{html_url}}"
limit: 10
empty: Sin dependencias.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

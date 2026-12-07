---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKING"
nombre: "Issues bloqueados"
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
  - "Issues bloqueados"
---
# Issues bloqueados

Tool `GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKING` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKING`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `issues: []` en el issue 5716, coherente con `issue_dependencies_summary.total_blocking: 0`. Ojo: la clave es `issues`, no `items`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issues que dependen de uno dado: los que esperan a que este se cierre.

```composio
type: list
tool: GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKING
path: issues
label: Bloquea a
item: "#{{number}} {{title}}"
subtitle: "{{state}}"
link: "{{html_url}}"
limit: 10
empty: Este issue no bloquea a ninguno.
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
tool: GITHUB_LIST_ISSUE_DEPENDENCIES_BLOCKING
path: issues
label: Bloquea a
link: "{{html_url}}"
limit: 10
empty: Sin dependientes.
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

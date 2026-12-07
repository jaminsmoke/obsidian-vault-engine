---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST_FOR_AUTHENTICATED_USER"
nombre: "Issues del usuario autenticado"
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
  - "Issues del usuario autenticado"
---
# Issues del usuario autenticado

Tool `GITHUB_ISSUES_LIST_FOR_AUTHENTICATED_USER` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []` con `state: open` y `filter: created`: la cuenta no ha creado issues abiertos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issues de la cuenta autenticada, con filtros por estado, etiquetas y fecha.

```composio
type: list
tool: GITHUB_ISSUES_LIST_FOR_AUTHENTICATED_USER
path: details
label: Issues creados por mí
item: "#{{number}} {{title}}"
subtitle: "{{state}} · {{created_at}}"
link: "{{html_url}}"
limit: 10
empty: Sin issues creados.
refresh: manual
args:
  state: open
  filter: created
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_ISSUES_LIST_FOR_AUTHENTICATED_USER
path: details
label: Issues asignados
link: "{{html_url}}"
limit: 10
empty: Sin issues asignados.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
  - label: Actualizado
    path: updated_at
    format: relative
args:
  state: open
  filter: assigned
  per_page: 5
```

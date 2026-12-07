---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST_RELATES_TO"
nombre: "Issues relacionados"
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
  - "Issues relacionados"
---
# Issues relacionados

Tool `GITHUB_ISSUES_LIST_RELATES_TO` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST_RELATES_TO`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []` en el issue 5716: no tiene relaciones declaradas con otros issues.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issues enlazados como «relacionados» con un issue.

```composio
type: list
tool: GITHUB_ISSUES_LIST_RELATES_TO
path: details
label: Relacionados
item: "#{{number}} {{title}}"
subtitle: "{{state}}"
link: "{{html_url}}"
limit: 10
empty: Sin issues relacionados.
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
tool: GITHUB_ISSUES_LIST_RELATES_TO
path: details
label: Relaciones
link: "{{html_url}}"
limit: 10
empty: Sin relaciones.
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

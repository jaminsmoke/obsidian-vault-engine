---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ISSUE"
nombre: "Un issue"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
aliases:
  - "Un issue"
---
# Un issue

Tool `GITHUB_GET_AN_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `fields`, `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: `ComposioHQ/composio#5716`, abierto, 2 comentarios, etiqueta `bug`, `sub_issues_summary.total: 0` y `issue_dependencies_summary.total_blocked_by: 0`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae el issue completo: estado, autor, cuerpo, etiquetas y resúmenes de sub-issues y dependencias.

```composio
type: fields
tool: GITHUB_GET_AN_ISSUE
label: Issue 5716
refresh: open
ttl: 120
props:
  - path: number
    label: Número
    format: number
  - path: title
    label: Título
    format: text
  - path: state
    label: Estado
    format: badge
    map:
      open: green
      closed: purple
  - path: comments
    label: Comentarios
    format: number
  - path: html_url
    label: En GitHub
    format: link
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_GET_AN_ISSUE
path: labels
label: Etiquetas del issue
item: "{{name}}"
subtitle: "{{description}}"
limit: 10
empty: Sin etiquetas.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
```

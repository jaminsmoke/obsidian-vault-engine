---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_LABELS_FOR_AN_ISSUE"
nombre: "Etiquetas de un issue"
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
  - "Etiquetas de un issue"
---
# Etiquetas de un issue

Tool `GITHUB_LIST_LABELS_FOR_AN_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_LABELS_FOR_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `labels: [1]` en el issue 5716: la etiqueta `bug`, color `d73a4a`, de serie.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista solo las etiquetas de un issue, sin traer el resto del issue.

```composio
type: list
tool: GITHUB_LIST_LABELS_FOR_AN_ISSUE
path: labels
label: Etiquetas del issue
item: "{{name}}"
subtitle: "{{description}}"
limit: 20
empty: Sin etiquetas.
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
tool: GITHUB_LIST_LABELS_FOR_AN_ISSUE
path: labels
label: Etiquetas
limit: 20
empty: Sin etiquetas.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Color
    path: color
  - label: De serie
    path: default
    format: boolean
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST_ISSUE_ARTIFACTS"
nombre: "Artefactos de un issue"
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
  - "Artefactos de un issue"
---
# Artefactos de un issue

Tool `GITHUB_ISSUES_LIST_ISSUE_ARTIFACTS` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST_ISSUE_ARTIFACTS`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []` en el issue 5716: no hay artefactos que listar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los artefactos asociados a un issue, filtrables por tipo.

```composio
type: list
tool: GITHUB_ISSUES_LIST_ISSUE_ARTIFACTS
path: details
label: Artefactos del issue
item: "{{id}}"
subtitle: "{{type}}"
limit: 10
empty: Sin artefactos en este issue.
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
tool: GITHUB_ISSUES_LIST_ISSUE_ARTIFACTS
path: details
label: Artefactos
limit: 10
empty: Sin artefactos.
refresh: manual
columns:
  - label: Id
    path: id
  - label: Tipo
    path: type
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

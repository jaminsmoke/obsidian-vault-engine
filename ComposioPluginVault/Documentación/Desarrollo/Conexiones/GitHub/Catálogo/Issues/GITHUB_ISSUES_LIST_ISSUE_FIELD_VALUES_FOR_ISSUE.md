---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST_ISSUE_FIELD_VALUES_FOR_ISSUE"
nombre: "Valores de campos de un issue"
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
  - "Valores de campos de un issue"
---
# Valores de campos de un issue

Tool `GITHUB_ISSUES_LIST_ISSUE_FIELD_VALUES_FOR_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST_ISSUE_FIELD_VALUES_FOR_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []` en el issue 5716: el repositorio no tiene issue fields definidos, así que el issue no guarda valores propios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los valores de los issue fields (campos personalizados de la organización) de un issue concreto.

```composio
type: list
tool: GITHUB_ISSUES_LIST_ISSUE_FIELD_VALUES_FOR_ISSUE
path: details
label: Campos del issue
item: "{{name}}"
subtitle: "{{value}}"
limit: 10
empty: Sin campos personalizados.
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
tool: GITHUB_ISSUES_LIST_ISSUE_FIELD_VALUES_FOR_ISSUE
path: details
label: Valores
limit: 10
empty: Sin valores.
refresh: manual
columns:
  - label: Campo
    path: name
  - label: Valor
    path: value
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_BRANCH"
nombre: "Get a branch"
familia: "Ramas"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - chart
  - timeline
estado: "completado"
aliases:
  - "Get a branch"
---

# Get a branch

Tool `GITHUB_GET_A_BRANCH` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `button`, `actions`
- **Recomendado**: `fields` con el SHA corto y el estado de protección
- **Limitaciones**: `branch` no acepta comodines. Para el detalle de las reglas usa `GITHUB_GET_BRANCH_PROTECTION` o `GITHUB_GET_RULES_FOR_A_BRANCH`.

## Detalle de la rama

```composio
type: fields
tool: GITHUB_GET_A_BRANCH
label: Rama main
refresh: manual
props:
  - path: name
    label: Rama
  - path: commit.sha
    label: SHA
    format: short
  - path: protected
    label: Protegida
    format: boolean
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  branch: main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_BRANCH
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: branch
  label: Rama
  default: main
  required: true
  type: select
  options:
  - main
  optionsFrom:
    tool: GITHUB_LIST_BRANCHES
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: branches
    valuePath: name
    labelPath: name
```

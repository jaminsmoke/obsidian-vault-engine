---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CHECK_SUITES_FOR_A_GIT_REFERENCE"
nombre: "List check suites for a git reference"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "List check suites for a git reference"
---

# List check suites for a git reference

Tool `GITHUB_LIST_CHECK_SUITES_FOR_A_GIT_REFERENCE` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `form`
- **Recomendado**: `table` con app, estado y conclusión
- **Limitaciones**: necesita una referencia con check suites. `ref` puede ser SHA, rama o tag.

## Check suites de main

```composio
type: table
tool: GITHUB_LIST_CHECK_SUITES_FOR_A_GIT_REFERENCE
path: check_suites
label: Check suites
limit: 20
empty: Sin check suites.
refresh: manual
columns:
  - label: App
    path: app.name
  - label: Estado
    path: status
  - label: Conclusión
    path: conclusion
  - label: Actualizado
    path: updated_at
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_CHECK_SUITES_FOR_A_GIT_REFERENCE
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
- key: ref
  label: Referencia
  default: main
  required: true
  type: select
  options:
  - main
  - 0.4.7
- key: check_name
  label: Nombre del check
  placeholder: ci
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 20
```

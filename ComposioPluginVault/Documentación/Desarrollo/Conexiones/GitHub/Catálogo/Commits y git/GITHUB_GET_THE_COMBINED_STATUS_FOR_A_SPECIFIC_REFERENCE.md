---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_COMBINED_STATUS_FOR_A_SPECIFIC_REFERENCE"
nombre: "Get the combined status for a specific reference"
familia: "Commits y git"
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
  - "Get the combined status for a specific reference"
---

# Get the combined status for a specific reference

Tool `GITHUB_GET_THE_COMBINED_STATUS_FOR_A_SPECIFIC_REFERENCE` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `form`
- **Recomendado**: `fields` con el estado global y el número de estados
- **Limitaciones**: el estado combinado puede ser `pending` aunque no haya estados; es el comportamiento de GitHub cuando no existen checks.

## Estado combinado

```composio
type: fields
tool: GITHUB_GET_THE_COMBINED_STATUS_FOR_A_SPECIFIC_REFERENCE
label: Estado de main
refresh: manual
props:
  - path: state
    label: Estado
  - path: total_count
    label: Estados
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_THE_COMBINED_STATUS_FOR_A_SPECIFIC_REFERENCE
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
- key: per_page
  label: Resultados por página
  type: number
  default: 10
```

---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REFERENCE"
nombre: "Get a reference"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Get a reference"
---

# Get a reference

Tool `GITHUB_GET_A_REFERENCE` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` para ver el SHA al que apunta la rama
- **Limitaciones**: `ref` debe ir cualificado: `heads/main` para ramas o `tags/0.4.3` para tags.

## Referencia de main

```composio
type: fields
tool: GITHUB_GET_A_REFERENCE
label: heads/main
refresh: manual
props:
  - path: ref
    label: Referencia
  - path: object.type
    label: Tipo
  - path: object.sha
    label: SHA
    format: short
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: heads/main
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_REFERENCE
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
  default: heads/main
  required: true
  type: select
  options:
  - heads/main
  - tags/0.4.7
```

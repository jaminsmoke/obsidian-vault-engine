---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_BLOB"
nombre: "Get a blob"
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
  - "Get a blob"
---

# Get a blob

Tool `GITHUB_GET_A_BLOB` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con tamaño y codificación
- **Limitaciones**: necesita el SHA del **blob**, no el del commit. El contenido suele venir en base64; este ejemplo evita mostrarlo entero.

## Metadatos del blob

```composio
type: fields
tool: GITHUB_GET_A_BLOB
label: .githooks/pre-commit
refresh: manual
props:
  - path: sha
    label: SHA
    format: short
  - path: size
    label: Tamaño
    format: number
  - path: encoding
    label: Codificación
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  file_sha: be32c552fc92dbd5339e7538e9ba10e9c0177dce
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_BLOB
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
- key: file_sha
  label: File sha
  default: be32c552fc92dbd5339e7538e9ba10e9c0177dce
  required: true
```

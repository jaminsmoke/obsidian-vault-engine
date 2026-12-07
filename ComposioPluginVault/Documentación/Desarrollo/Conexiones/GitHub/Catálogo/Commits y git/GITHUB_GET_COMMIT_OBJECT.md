---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_COMMIT_OBJECT"
nombre: "Get a commit object"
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
  - "Get a commit object"
---

# Get a commit object

Tool `GITHUB_GET_COMMIT_OBJECT` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con mensaje, autor y verificación
- **Limitaciones**: usa el endpoint Git Data, no el de commits de la API REST. Necesita el SHA completo.

## Objeto commit

```composio
type: fields
tool: GITHUB_GET_COMMIT_OBJECT
label: Commit 4c761bf
refresh: manual
props:
  - path: message
    label: Mensaje
    format: line
  - path: author.name
    label: Autor
  - path: verification.verified
    label: Verificado
    format: boolean
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  commit_sha: 4c761bf19e36eafdaed3d7fd9130062628cb42c0
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_COMMIT_OBJECT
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
- key: commit_sha
  label: SHA del commit
  default: 4c761bf19e36eafdaed3d7fd9130062628cb42c0
  required: true
```

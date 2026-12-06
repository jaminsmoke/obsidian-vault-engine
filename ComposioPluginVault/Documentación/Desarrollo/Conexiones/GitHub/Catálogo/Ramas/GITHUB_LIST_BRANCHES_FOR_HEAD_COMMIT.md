---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_BRANCHES_FOR_HEAD_COMMIT"
nombre: "List branches for head commit"
familia: "Ramas"
tipo: "lectura"
bloque_recomendado:
  - form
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
---

# List branches for head commit

Tool `GITHUB_LIST_BRANCHES_FOR_HEAD_COMMIT` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para pegar el SHA completo
- **Limitaciones**: solo devuelve ramas donde ese commit es el **head**. El SHA debe ser completo, no abreviado.

## Consulta

```composio
type: form
tool: GITHUB_LIST_BRANCHES_FOR_HEAD_COMMIT
label: Ramas por commit
submit: Consultar
description: Busca las ramas que terminan en este commit.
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
    label: SHA completo
    default: 413e732e04db768e201d65ebf9f09c7d342a4ea6
    required: true
```

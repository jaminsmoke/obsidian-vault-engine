---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMIT_COMMENTS"
nombre: "List commit comments"
familia: "Commits y git"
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
aliases:
  - "List commit comments"
---

# List commit comments

Tool `GITHUB_LIST_COMMIT_COMMENTS` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` con el SHA del commit
- **Limitaciones**: necesita un commit concreto. Puede devolver una lista vacía si el commit no tiene comentarios.

## Consulta

```composio
type: form
tool: GITHUB_LIST_COMMIT_COMMENTS
label: Comentarios del commit
submit: Consultar
description: Lista los comentarios de un commit concreto.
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

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_LIST_COMMIT_COMMENTS
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    commit_sha: 146c59ccf7d6f39d7b0350ce2abbfd26e81fb35b
```

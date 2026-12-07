---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMIT_COMMENTS_FOR_A_REPOSITORY"
nombre: "List commit comments for a repository"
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
  - "List commit comments for a repository"
---

# List commit comments for a repository

Tool `GITHUB_LIST_COMMIT_COMMENTS_FOR_A_REPOSITORY` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para listar todos los comentarios del repositorio
- **Limitaciones**: puede devolver una lista vacía si no hay comentarios de commit.

## Consulta

```composio
type: form
tool: GITHUB_LIST_COMMIT_COMMENTS_FOR_A_REPOSITORY
label: Comentarios del repositorio
submit: Consultar
description: Lista los comentarios de commit de todo el repositorio.
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: obsidian-composio-tools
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
  tool: GITHUB_LIST_COMMIT_COMMENTS_FOR_A_REPOSITORY
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
```

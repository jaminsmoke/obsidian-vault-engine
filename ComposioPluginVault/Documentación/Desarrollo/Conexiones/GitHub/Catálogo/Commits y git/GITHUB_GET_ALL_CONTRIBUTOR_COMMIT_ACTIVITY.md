---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ALL_CONTRIBUTOR_COMMIT_ACTIVITY"
nombre: "Get all contributor commit activity"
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
  - "Get all contributor commit activity"
---

# Get all contributor commit activity

Tool `GITHUB_GET_ALL_CONTRIBUTOR_COMMIT_ACTIVITY` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para lanzar el cálculo y ver el JSON completo
- **Limitaciones**: GitHub puede responder `202` mientras calcula las estadísticas; reintenta más tarde. El resultado puede tardar.

> [!note] Respuesta verificada
> GitHub puede responder 202 mientras calcula las estadísticas; reintenta más tarde.

## Consulta

```composio
type: form
tool: GITHUB_GET_ALL_CONTRIBUTOR_COMMIT_ACTIVITY
label: Actividad por contribuidor
submit: Consultar
description: Totales y semanas de commits por autor.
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
  tool: GITHUB_GET_ALL_CONTRIBUTOR_COMMIT_ACTIVITY
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
```

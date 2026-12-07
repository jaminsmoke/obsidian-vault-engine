---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_WEEKLY_COMMIT_ACTIVITY"
nombre: "Get the weekly commit activity"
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
  - "Get the weekly commit activity"
---

# Get the weekly commit activity

Tool `GITHUB_GET_THE_WEEKLY_COMMIT_ACTIVITY` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para ver altas y bajas por semana
- **Limitaciones**: pensado para repositorios con menos de 10.000 commits; puede devolver `202` mientras calcula.

## Actividad semanal

```composio
type: form
tool: GITHUB_GET_THE_WEEKLY_COMMIT_ACTIVITY
label: Actividad semanal
submit: Consultar
description: Adiciones y borrados por semana durante el último año.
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
  tool: GITHUB_GET_THE_WEEKLY_COMMIT_ACTIVITY
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
```

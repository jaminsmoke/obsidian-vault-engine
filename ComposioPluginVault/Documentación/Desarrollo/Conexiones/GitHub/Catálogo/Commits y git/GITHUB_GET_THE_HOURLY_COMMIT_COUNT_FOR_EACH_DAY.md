---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_HOURLY_COMMIT_COUNT_FOR_EACH_DAY"
nombre: "Get the hourly commit count for each day"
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
  - "Get the hourly commit count for each day"
---

# Get the hourly commit count for each day

Tool `GITHUB_GET_THE_HOURLY_COMMIT_COUNT_FOR_EACH_DAY` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` porque la respuesta es un array de `[día, hora, commits]`
- **Limitaciones**: GitHub puede responder `202` mientras calcula las estadísticas.

> [!note] Respuesta verificada
> GitHub puede responder 202 mientras calcula las estadísticas.

## Punch card

```composio
type: form
tool: GITHUB_GET_THE_HOURLY_COMMIT_COUNT_FOR_EACH_DAY
label: Commits por día y hora
submit: Consultar
description: Devuelve la distribución horaria de commits.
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
  tool: GITHUB_GET_THE_HOURLY_COMMIT_COUNT_FOR_EACH_DAY
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
```

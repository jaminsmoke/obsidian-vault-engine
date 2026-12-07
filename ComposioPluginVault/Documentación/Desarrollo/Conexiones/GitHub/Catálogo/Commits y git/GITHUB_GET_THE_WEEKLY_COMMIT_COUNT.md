---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_WEEKLY_COMMIT_COUNT"
nombre: "Get the weekly commit count"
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
  - "Get the weekly commit count"
---

# Get the weekly commit count

Tool `GITHUB_GET_THE_WEEKLY_COMMIT_COUNT` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para ver la serie del propietario y del total
- **Limitaciones**: devuelve las últimas 52 semanas. GitHub puede responder `202` o vacío mientras calcula.

> [!note] Respuesta verificada
> devuelve las últimas 52 semanas.

## Recuento semanal

```composio
type: form
tool: GITHUB_GET_THE_WEEKLY_COMMIT_COUNT
label: Commits por semana
submit: Consultar
description: Serie semanal del propietario y de todos los contribuidores.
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
  tool: GITHUB_GET_THE_WEEKLY_COMMIT_COUNT
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
```

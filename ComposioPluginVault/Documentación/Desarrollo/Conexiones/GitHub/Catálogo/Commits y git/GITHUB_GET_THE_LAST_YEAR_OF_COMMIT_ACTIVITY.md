---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_LAST_YEAR_OF_COMMIT_ACTIVITY"
nombre: "Get the last year of commit activity"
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
  - "Get the last year of commit activity"
---

# Get the last year of commit activity

Tool `GITHUB_GET_THE_LAST_YEAR_OF_COMMIT_ACTIVITY` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para obtener las 52 semanas completas
- **Limitaciones**: GitHub puede devolver `202` mientras prepara los datos; reintenta después.

## Actividad anual

```composio
type: form
tool: GITHUB_GET_THE_LAST_YEAR_OF_COMMIT_ACTIVITY
label: Últimas 52 semanas
submit: Consultar
description: Devuelve los commits por semana y por día.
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
  tool: GITHUB_GET_THE_LAST_YEAR_OF_COMMIT_ACTIVITY
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
```

---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_RULES_FOR_A_BRANCH"
nombre: "Get rules for a branch"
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
aliases:
  - "Get rules for a branch"
---

# Get rules for a branch

Tool `GITHUB_GET_RULES_FOR_A_BRANCH` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para consultar las reglas activas de una rama concreta
- **Limitaciones**: solo devuelve reglas activas; las reglas en `evaluate` o `disabled` quedan fuera. `branch` no acepta comodines.

## Consulta

```composio
type: form
tool: GITHUB_GET_RULES_FOR_A_BRANCH
label: Reglas de la rama
submit: Consultar
description: Devuelve las reglas activas que afectan a la rama.
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: branch
  label: Rama
  default: main
  required: true
  type: select
  options:
  - main
  optionsFrom:
    tool: GITHUB_LIST_BRANCHES
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: branches
    valuePath: name
    labelPath: name
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_GET_RULES_FOR_A_BRANCH
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    branch: main
```

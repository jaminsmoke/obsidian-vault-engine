---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_BRANCH_PROTECTION"
nombre: "Get branch protection"
familia: "Ramas"
tipo: "lectura"
bloque_recomendado:
  - form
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
  - "Get branch protection"
---

# Get branch protection

Tool `GITHUB_GET_BRANCH_PROTECTION` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `form`, `value`, `fields`
- **Recomendado**: `form` con propietario, repositorio y rama
- **Limitaciones**: devuelve la protección clásica; las reglas nuevas pueden vivir en rulesets y consultarse con `GITHUB_GET_RULES_FOR_A_BRANCH`. Requiere permiso de lectura de administración.

## Consulta

```composio
type: form
tool: GITHUB_GET_BRANCH_PROTECTION
label: Protección de rama
submit: Consultar
description: Devuelve checks, revisiones y restricciones de la rama.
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
  tool: GITHUB_GET_BRANCH_PROTECTION
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    branch: main
```

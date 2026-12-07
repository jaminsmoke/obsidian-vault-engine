---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ADMIN_BRANCH_PROTECTION"
nombre: "Get admin branch protection"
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
  - "Get admin branch protection"
---

# Get admin branch protection

Tool `GITHUB_GET_ADMIN_BRANCH_PROTECTION` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `form`, `value`, `fields`
- **Recomendado**: `form` para indicar la rama protegida
- **Limitaciones**: solo funciona con protección clásica de rama. Si la rama no está protegida o faltan permisos de administración, GitHub responde `404`.

> [!note] Respuesta verificada
> solo funciona con protección clásica de rama.

## Consulta

```composio
type: form
tool: GITHUB_GET_ADMIN_BRANCH_PROTECTION
label: Protección de administradores
submit: Consultar
description: Comprueba si los administradores quedan sujetos a la protección.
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
  tool: GITHUB_GET_ADMIN_BRANCH_PROTECTION
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    branch: main
```

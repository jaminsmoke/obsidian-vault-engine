---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_USERS_WITH_ACCESS_TO_THE_PROTECTED_BRANCH"
nombre: "Get users with access to the protected branch"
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
  - "Get users with access to the protected branch"
---

# Get users with access to the protected branch

Tool `GITHUB_GET_USERS_WITH_ACCESS_TO_THE_PROTECTED_BRANCH` · lectura · Ramas.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` para elegir la rama
- **Limitaciones**: lista usuarios con acceso explícito de push. Un `404` se devuelve como lista vacía y también puede indicar que la rama o la protección no existen.

> [!note] Respuesta verificada
> lista usuarios con acceso explícito de push.

## Consulta

```composio
type: form
tool: GITHUB_GET_USERS_WITH_ACCESS_TO_THE_PROTECTED_BRANCH
label: Usuarios con acceso
submit: Consultar
description: Usuarios con permiso explícito de push a la rama.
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
  tool: GITHUB_GET_USERS_WITH_ACCESS_TO_THE_PROTECTED_BRANCH
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    branch: main
```

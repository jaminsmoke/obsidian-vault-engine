---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER"
nombre: "List issues for user"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - value
  - list
  - table
  - timeline
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
estado: "completado"
aliases:
  - "Issues asignados"
---

# Issues asignados

Tool `GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER` · lectura · Issues.

## Issues asignados a mí

```composio
type: list
tool: GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER
path: issues
label: Mis issues
item: "#{{number}} {{title}}"
subtitle: "{{repository.full_name}} · {{state}}"
link: "{{html_url}}"
limit: 10
empty: Sin issues asignados.
refresh: manual
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
  - label: Ejecutar
    tool: GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER
    result: notice
```

Relacionado: [[GITHUB_LIST_REPOSITORY_ISSUES|Issues de un repositorio]].

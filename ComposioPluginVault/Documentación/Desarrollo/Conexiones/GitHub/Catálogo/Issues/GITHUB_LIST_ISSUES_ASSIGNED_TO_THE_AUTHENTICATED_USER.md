---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER"
nombre: "List issues for user"
familia: "Issues"
tipo: "lectura"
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

Relacionado: [[GITHUB_LIST_REPOSITORY_ISSUES|Issues de un repositorio]].

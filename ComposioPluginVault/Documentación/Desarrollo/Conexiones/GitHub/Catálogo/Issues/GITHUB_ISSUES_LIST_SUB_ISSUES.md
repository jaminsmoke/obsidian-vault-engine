---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST_SUB_ISSUES"
nombre: "Sub-issues (variante)"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - table
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Sub-issues (variante)"
---
# Sub-issues (variante)

Tool `GITHUB_ISSUES_LIST_SUB_ISSUES` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST_SUB_ISSUES`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []` en el issue 5716, coherente con `sub_issues_summary.total: 0`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los sub-issues de un issue. Devuelve el mismo contenido que `GITHUB_LIST_SUB_ISSUES`, bajo la clave `details`.

```composio
type: list
tool: GITHUB_ISSUES_LIST_SUB_ISSUES
path: details
label: Sub-issues
item: "#{{number}} {{title}}"
subtitle: "{{state}} · {{created_at}}"
link: "{{html_url}}"
limit: 10
empty: Sin sub-issues.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_ISSUES_LIST_SUB_ISSUES
path: details
label: Sub-issues
link: "{{html_url}}"
limit: 10
empty: Sin sub-issues.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
args:
  owner: ComposioHQ
  repo: composio
  issue_number: 5716
  per_page: 5
```

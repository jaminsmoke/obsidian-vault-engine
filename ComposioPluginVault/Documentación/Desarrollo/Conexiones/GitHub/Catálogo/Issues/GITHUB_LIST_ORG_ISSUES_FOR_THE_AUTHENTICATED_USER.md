---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORG_ISSUES_FOR_THE_AUTHENTICATED_USER"
nombre: "Issues de una organización"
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
  - "Issues de una organización"
---
# Issues de una organización

Tool `GITHUB_LIST_ORG_ISSUES_FOR_THE_AUTHENTICATED_USER` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORG_ISSUES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `issues: []` en `SiberIA-Solutions` con `state: open`: la organización no tiene issues abiertos asignados a la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issues de una organización que afectan a la cuenta autenticada, filtrables por estado, etiquetas y tipo.

```composio
type: list
tool: GITHUB_LIST_ORG_ISSUES_FOR_THE_AUTHENTICATED_USER
path: issues
label: Issues en SiberIA-Solutions
item: "#{{number}} {{title}}"
subtitle: "{{state}} · {{repository_url}}"
link: "{{html_url}}"
limit: 10
empty: Sin issues abiertos en la organización.
refresh: manual
args:
  org: SiberIA-Solutions
  state: open
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_ORG_ISSUES_FOR_THE_AUTHENTICATED_USER
path: issues
label: Issues de la organización
link: "{{html_url}}"
limit: 10
empty: Sin issues.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
  - label: Actualizado
    path: updated_at
    format: relative
args:
  org: SiberIA-Solutions
  state: all
  per_page: 5
```

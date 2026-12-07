---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST"
nombre: "Issues del usuario"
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
  - "Issues del usuario"
---
# Issues del usuario

Tool `GITHUB_ISSUES_LIST` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: `details: []` con `state: open` para la cuenta `jaminsmoke`: sus repositorios propios no tienen issues abiertos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los issues que afectan a la cuenta autenticada: propios, asignados, de organizaciones y de repos donde colabora.

```composio
type: list
tool: GITHUB_ISSUES_LIST
path: details
label: Issues de mi cuenta
item: "#{{number}} {{title}}"
subtitle: "{{state}} · {{user.login}}"
link: "{{html_url}}"
limit: 10
empty: Sin issues abiertos en tus repositorios.
refresh: manual
args:
  state: open
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_ISSUES_LIST
path: details
label: Issues por estado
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
  - label: Autor
    path: user.login
args:
  state: open
  per_page: 5
```

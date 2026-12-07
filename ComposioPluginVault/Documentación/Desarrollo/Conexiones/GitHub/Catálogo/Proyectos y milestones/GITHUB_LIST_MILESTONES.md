---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_MILESTONES"
nombre: "Milestones de un repositorio"
familia: "Proyectos y milestones"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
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
  - "Milestones de un repositorio"
---
# Milestones de un repositorio

Tool `GITHUB_LIST_MILESTONES` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_MILESTONES`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [2]` en `hibernation-harness`: `v0.6.0` (5 abiertos) y `0.1.0 · implementación` (2 abiertos).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los milestones del repositorio con estado, número y recuento de issues.

```composio
type: table
tool: GITHUB_LIST_MILESTONES
path: details
label: Milestones
link: "{{html_url}}"
limit: 20
empty: Sin milestones.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
  - label: Abiertos
    path: open_issues
    format: number
  - label: Cerrados
    path: closed_issues
    format: number
  - label: Creado
    path: created_at
    format: relative
args:
  owner: jaminsmoke
  repo: hibernation-harness
  state: all
  per_page: 10
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_MILESTONES
path: details
label: Milestones abiertos
item: "{{title}}"
subtitle: "{{open_issues}} abiertos"
link: "{{html_url}}"
limit: 20
empty: Sin milestones abiertos.
refresh: manual
args:
  owner: jaminsmoke
  repo: hibernation-harness
  state: open
  per_page: 10
```

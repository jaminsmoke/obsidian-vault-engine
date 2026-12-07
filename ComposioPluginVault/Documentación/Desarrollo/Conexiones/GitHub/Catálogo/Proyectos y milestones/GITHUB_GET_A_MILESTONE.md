---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_MILESTONE"
nombre: "Un milestone"
familia: "Proyectos y milestones"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Un milestone"
---
# Un milestone

Tool `GITHUB_GET_A_MILESTONE` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_MILESTONE`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Milestone 1 `v0.6.0` de `jaminsmoke/hibernation-harness`: abierto, 5 issues abiertos, 0 cerrados, creado el 2026-12-02 y sin fecha límite (`due_on: null`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un milestone por su número, con estado, recuento de issues y fecha límite.

```composio
type: fields
tool: GITHUB_GET_A_MILESTONE
label: Milestone v0.6.0
refresh: open
ttl: 120
props:
  - path: number
    label: Número
    format: number
  - path: title
    label: Título
  - path: state
    label: Estado
    format: badge
    map:
      open: green
      closed: purple
  - path: open_issues
    label: Issues abiertos
    format: number
  - path: closed_issues
    label: Cerrados
    format: number
  - path: created_at
    label: Creado
    format: relative
  - path: html_url
    label: En GitHub
    format: link
args:
  owner: jaminsmoke
  repo: hibernation-harness
  milestone_number: 1
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_A_MILESTONE
path: title
label: Milestone abierto
format: text
refresh: manual
args:
  owner: jaminsmoke
  repo: hibernation-harness
  milestone_number: 1
```

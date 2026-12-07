---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_PROJECT"
nombre: "Un proyecto v2"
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
  - "Un proyecto v2"
---
# Un proyecto v2

Tool `GITHUB_GET_A_PROJECT` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_PROJECT`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Proyecto 12 `Hibernation Harness` de `jaminsmoke`: privado, abierto, 8 items, id 28889268 y actualizado el 2026-12-06.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un proyecto v2 por su número, del usuario o de la organización, con estado y visibilidad.

```composio
type: fields
tool: GITHUB_GET_A_PROJECT
label: Proyecto Hibernation Harness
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
  - path: public
    label: Público
    format: boolean
  - path: owner_login
    label: Propietario
  - path: updated_at
    label: Actualizado
    format: relative
  - path: html_url
    label: En GitHub
    format: link
args:
  username: jaminsmoke
  project_number: 12
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_A_PROJECT
path: description
label: Para qué sirve
format: text
refresh: manual
args:
  username: jaminsmoke
  project_number: 12
```

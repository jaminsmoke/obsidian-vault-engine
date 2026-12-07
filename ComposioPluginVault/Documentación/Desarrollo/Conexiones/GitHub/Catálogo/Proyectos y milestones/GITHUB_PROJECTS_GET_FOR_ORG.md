---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_GET_FOR_ORG"
nombre: "Un proyecto v2 de organización"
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
  - "Un proyecto v2 de organización"
---
# Un proyecto v2 de organización

Tool `GITHUB_PROJECTS_GET_FOR_ORG` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PROJECTS_GET_FOR_ORG`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Proyecto 1 `dehesaPlatform` de `SiberIA-Solutions`: privado, abierto, id 25549125 y `node_id PVT_kwDOEb7Lec4BhdlF`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un proyecto v2 de la organización por su número, con estado, visibilidad y descripción.

```composio
type: fields
tool: GITHUB_PROJECTS_GET_FOR_ORG
label: dehesaPlatform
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
  - path: owner.login
    label: Organización
  - path: updated_at
    label: Actualizado
    format: relative
  - path: node_id
    label: Node id
args:
  org: SiberIA-Solutions
  project_number: 1
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_PROJECTS_GET_FOR_ORG
path: description
label: Descripción
format: text
refresh: manual
args:
  org: SiberIA-Solutions
  project_number: 1
```

---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORGANIZATION_PROJECT_ITEM"
nombre: "Un item de proyecto de organización"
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
  - "Un item de proyecto de organización"
---
# Un item de proyecto de organización

Tool `GITHUB_GET_ORGANIZATION_PROJECT_ITEM` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ORGANIZATION_PROJECT_ITEM`
- **Familia**: Proyectos y milestones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Item `252531376` del proyecto 1 de `SiberIA-Solutions`: el issue #570 «✅ Fénix: evaluar tareas completas y comparar modelos en el modo único».

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae un item concreto de un proyecto v2 de organización.

```composio
type: fields
tool: GITHUB_GET_ORGANIZATION_PROJECT_ITEM
label: Item de dehesaPlatform
refresh: open
ttl: 120
props:
  - path: content.title
    label: Título
  - path: content.number
    label: Número
    format: number
  - path: content_type
    label: Tipo
    format: badge
    map:
      Issue: green
      PullRequest: purple
      DraftIssue: gray
  - path: content.state
    label: Estado
  - path: created_at
    label: Añadido
    format: relative
  - path: content.html_url
    label: En GitHub
    format: link
args:
  org: SiberIA-Solutions
  project_number: 1
  item_id: 252531376
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_ORGANIZATION_PROJECT_ITEM
path: content.body
label: Descripción del item
format: line
refresh: manual
args:
  org: SiberIA-Solutions
  project_number: 1
  item_id: 252531376
```

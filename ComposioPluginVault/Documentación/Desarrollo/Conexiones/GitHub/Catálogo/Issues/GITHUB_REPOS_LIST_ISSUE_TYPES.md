---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_LIST_ISSUE_TYPES"
nombre: "Tipos de issue del repositorio"
familia: "Issues"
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
  - "Tipos de issue del repositorio"
---
# Tipos de issue del repositorio

Tool `GITHUB_REPOS_LIST_ISSUE_TYPES` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_LIST_ISSUE_TYPES`
- **Familia**: Issues
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [3]` en `ComposioHQ/composio`: `Task` (amarillo), `Bug` (rojo) y `Feature` (azul), los tres `is_enabled: true`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los tipos de issue definidos en el repositorio, con color y si están activos.

```composio
type: table
tool: GITHUB_REPOS_LIST_ISSUE_TYPES
path: details
label: Tipos de issue
limit: 10
empty: Sin tipos definidos.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Descripción
    path: description
    format: line
  - label: Color
    path: color
  - label: Activo
    path: is_enabled
    format: boolean
args:
  owner: ComposioHQ
  repo: composio
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_REPOS_LIST_ISSUE_TYPES
path: details
label: Tipos de issue
item: "{{name}}"
subtitle: "{{description}}"
limit: 10
empty: Sin tipos definidos.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
```

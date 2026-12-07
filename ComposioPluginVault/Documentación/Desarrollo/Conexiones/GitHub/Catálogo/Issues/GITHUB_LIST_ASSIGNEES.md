---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ASSIGNEES"
nombre: "Personas asignables"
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
  - "Personas asignables"
---
# Personas asignables

Tool `GITHUB_LIST_ASSIGNEES` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ASSIGNEES`
- **Familia**: Issues
- **Bloques compatibles**: `list`, `table`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list`
- **Datos verificados**: 5 cuentas con permiso de asignación en `ComposioHQ/composio`: `aaliya-png`, `abhishekpatil4`, `abir-taheer`, `acsrujan` y `akram-composio`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista las cuentas que pueden asignarse a issues en un repositorio.

```composio
type: list
tool: GITHUB_LIST_ASSIGNEES
path: details
label: Asignables en ComposioHQ/composio
item: "{{login}}"
subtitle: "{{html_url}}"
link: "{{html_url}}"
limit: 20
empty: Sin personas asignables.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: table
tool: GITHUB_LIST_ASSIGNEES
path: details
label: Asignables
link: "{{html_url}}"
limit: 20
empty: Sin personas asignables.
refresh: manual
columns:
  - label: Cuenta
    path: login
    link: true
  - label: Tipo
    path: type
  - label: Admin
    path: site_admin
    format: boolean
args:
  owner: ComposioHQ
  repo: composio
  per_page: 5
```

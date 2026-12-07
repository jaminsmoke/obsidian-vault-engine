---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_LIST_ISSUE_TYPES_FOR_AUTHENTICATED_USER"
nombre: "Mis tipos de issue"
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
  - "Mis tipos de issue"
---
# Mis tipos de issue

Tool `GITHUB_USERS_LIST_ISSUE_TYPES_FOR_AUTHENTICATED_USER` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_LIST_ISSUE_TYPES_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [3]` para la cuenta: `Task`, `Bug` y `Feature`, creados el 2026-08-21 y todos activos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los tipos de issue de la cuenta autenticada, los que se aplican a sus repositorios personales.

```composio
type: table
tool: GITHUB_USERS_LIST_ISSUE_TYPES_FOR_AUTHENTICATED_USER
path: details
label: Mis tipos de issue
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
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_USERS_LIST_ISSUE_TYPES_FOR_AUTHENTICATED_USER
path: details
label: Tipos de issue
item: "{{name}}"
subtitle: "{{description}}"
limit: 10
empty: Sin tipos definidos.
refresh: manual
```

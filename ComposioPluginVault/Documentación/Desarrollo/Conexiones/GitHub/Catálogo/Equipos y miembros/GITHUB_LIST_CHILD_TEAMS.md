---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CHILD_TEAMS"
nombre: "Listar los equipos hijos"
familia: "Equipos y miembros"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Listar los equipos hijos"
---

# Listar los equipos hijos

Tool `GITHUB_LIST_CHILD_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CHILD_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin equipos hijos devuelve `{ "teams": [] }`.

Lista los equipos hijos del equipo indicado.

> [!note] Respuesta verificada
> Con el equipo `core` devuelve `{ "teams": [] }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_CHILD_TEAMS
label: Listar los equipos hijos
description: Lista los equipos hijos del equipo indicado.
submit: Listar hijos
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: team_slug
    label: "Equipo"
    required: true
    default: "core"

```

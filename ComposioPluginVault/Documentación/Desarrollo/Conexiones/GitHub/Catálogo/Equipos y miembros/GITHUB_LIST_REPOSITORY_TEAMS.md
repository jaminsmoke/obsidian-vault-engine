---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_TEAMS"
nombre: "Listar equipos de un repositorio"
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
  - "Listar equipos de un repositorio"
---

# Listar equipos de un repositorio

Tool `GITHUB_LIST_REPOSITORY_TEAMS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_TEAMS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo equipos de la organización propietaria; un repositorio personal siempre devuelve lista vacía.

Lista los equipos con acceso a un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/PersonalBar` devuelve `{ "teams": [] }`: es un repositorio personal.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_TEAMS
label: Listar equipos de un repositorio
description: Lista los equipos con acceso a un repositorio.
submit: Listar equipos
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
```

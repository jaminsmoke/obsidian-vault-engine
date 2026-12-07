---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_INVITATIONS"
nombre: "Listar invitaciones de un repositorio"
familia: "Colaboradores e invitaciones"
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
  - "Listar invitaciones de un repositorio"
---

# Listar invitaciones de un repositorio

Tool `GITHUB_LIST_REPOSITORY_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo devuelve invitaciones pendientes; las aceptadas o revocadas desaparecen de la lista.

Lista las invitaciones pendientes a colaborar en un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/PersonalBar` devuelve `{ "details": [] }`: no hay invitaciones pendientes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_INVITATIONS
label: Listar invitaciones de un repositorio
description: Lista las invitaciones pendientes a colaborar en un repositorio.
submit: Listar invitaciones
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
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```

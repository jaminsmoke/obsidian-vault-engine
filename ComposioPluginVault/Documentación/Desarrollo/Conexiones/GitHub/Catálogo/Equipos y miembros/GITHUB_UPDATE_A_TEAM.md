---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_TEAM"
nombre: "Actualizar un equipo"
familia: "Equipos y miembros"
tipo: "escritura"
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
  - "Actualizar un equipo"
---

# Actualizar un equipo

Tool `GITHUB_UPDATE_A_TEAM` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_TEAM`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `parent_team_id` cambia la jerarquía del equipo y va en `args`.

Cambia nombre, privacidad, descripción o permiso por defecto del equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_TEAM
label: Actualizar un equipo
description: "Cambia nombre, privacidad, descripción o permiso por defecto del equipo."
submit: Ejecutar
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
  - key: name
    label: "Nombre"
  - key: privacy
    label: "Privacidad"
    type: select
    default: "closed"
    options:
      - "closed"
      - "secret"
  - key: permission
    label: "Permiso por defecto"
    type: select
    default: "pull"
    options:
      - "pull"
      - "push"
      - "admin"
  - key: description
    label: "Descripción"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

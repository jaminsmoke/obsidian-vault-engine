---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_CREATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER"
nombre: "Crear tipo de issue propio"
familia: "Issues"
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
  - "Crear tipo de issue propio"
---
# Crear tipo de issue propio

Tool `GITHUB_USERS_CREATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_CREATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los tipos de la cuenta existen (Task, Bug y Feature); crear uno nuevo cambia la lista de todos sus repositorios personales.

Crea un tipo de issue para los repositorios personales de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_CREATE_ISSUE_TYPE_FOR_AUTHENTICATED_USER
label: "Crear tipo de issue propio"
description: "Crea un tipo de issue para los repositorios personales de la cuenta."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Chore
  - key: is_enabled
    label: "Activo"
    type: checkbox
    required: true
    default: true
  - key: color
    label: "Color"
    type: select
    default: gray
    options:
      - "gray"
      - "blue"
      - "green"
      - "yellow"
      - "orange"
      - "red"
      - "pink"
      - "purple"
  - key: description
    label: "Descripción"
    placeholder: "Trabajo de mantenimiento"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

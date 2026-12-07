---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_SET_MEMBERSHIP_FOR_USER"
nombre: "Fijar la pertenencia a la organización"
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
  - "Fijar la pertenencia a la organización"
---

# Fijar la pertenencia a la organización

Tool `GITHUB_ORGS_SET_MEMBERSHIP_FOR_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_SET_MEMBERSHIP_FOR_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Añade a la cuenta o cambia su rol en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_SET_MEMBERSHIP_FOR_USER
label: Fijar la pertenencia a la organización
description: "Añade a la cuenta o cambia su rol en la organización."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: username
    label: "Cuenta"
    required: true
    default: "jaminsmoke"
  - key: role
    label: "Rol en la organización"
    type: select
    default: "member"
    options:
      - "member"
      - "admin"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

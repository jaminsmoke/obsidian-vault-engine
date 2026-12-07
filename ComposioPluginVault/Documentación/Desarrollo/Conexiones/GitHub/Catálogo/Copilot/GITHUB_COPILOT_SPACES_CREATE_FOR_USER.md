---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_CREATE_FOR_USER"
nombre: "Crear Space propio"
familia: "Copilot"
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
  - "Crear Space propio"
---

# Crear Space propio

Tool `GITHUB_COPILOT_SPACES_CREATE_FOR_USER` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_CREATE_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Crea un Copilot Space en la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_CREATE_FOR_USER
label: Crear Space propio
description: Crea un Copilot Space en la cuenta.
submit: Ejecutar
result: notice
fields:
  - key: username
    label: "Cuenta"
    required: true
    default: jaminsmoke
  - key: name
    label: "Nombre"
    required: true
    default: Documentación
  - key: description
    label: "Descripción"
    type: textarea
  - key: base_role
    label: "Rol base"
    type: select
    default: reader
    options:
      - "reader"
      - "writer"
      - "admin"
      - "no_access"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

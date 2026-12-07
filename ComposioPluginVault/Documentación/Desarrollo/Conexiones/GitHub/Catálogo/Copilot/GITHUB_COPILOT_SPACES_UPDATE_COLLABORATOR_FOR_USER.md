---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_UPDATE_COLLABORATOR_FOR_USER"
nombre: "Cambiar rol de un colaborador de Space (cuenta)"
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
  - "Cambiar rol de un colaborador de Space (cuenta)"
---

# Cambiar rol de un colaborador de Space (cuenta)

Tool `GITHUB_COPILOT_SPACES_UPDATE_COLLABORATOR_FOR_USER` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_UPDATE_COLLABORATOR_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Ajusta el rol de una persona o equipo en un Space propio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_UPDATE_COLLABORATOR_FOR_USER
label: Cambiar rol de un colaborador de Space (cuenta)
description: Ajusta el rol de una persona o equipo en un Space propio.
submit: Ejecutar
result: notice
fields:
  - key: username
    label: "Cuenta"
    required: true
    default: jaminsmoke
  - key: space_number
    label: "Número del Space"
    required: true
    default: 1
  - key: actor_type
    label: "Tipo de colaborador"
    type: select
    default: User
    options:
      - "User"
      - "Team"
  - key: actor_identifier
    label: "Usuario o equipo"
    required: true
    default: jaminsmoke
  - key: role
    label: "Rol"
    type: select
    default: reader
    options:
      - "reader"
      - "writer"
      - "admin"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `admin` el colaborador puede gestionar el Space.

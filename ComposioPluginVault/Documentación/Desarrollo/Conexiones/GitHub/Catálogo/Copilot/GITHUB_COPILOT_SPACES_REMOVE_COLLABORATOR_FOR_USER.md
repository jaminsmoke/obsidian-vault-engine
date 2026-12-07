---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_REMOVE_COLLABORATOR_FOR_USER"
nombre: "Quitar colaborador de un Space propio"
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
  - "Quitar colaborador de un Space propio"
---

# Quitar colaborador de un Space propio

Tool `GITHUB_COPILOT_SPACES_REMOVE_COLLABORATOR_FOR_USER` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_REMOVE_COLLABORATOR_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Retira el acceso de una persona o equipo a un Space de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_REMOVE_COLLABORATOR_FOR_USER
label: Quitar colaborador de un Space propio
description: Retira el acceso de una persona o equipo a un Space de la cuenta.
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
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> La persona o el equipo pierde el acceso al Space.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_ADD_COLLABORATOR_FOR_ORG"
nombre: "Añadir colaborador a un Space de la organización"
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
  - "Añadir colaborador a un Space de la organización"
---

# Añadir colaborador a un Space de la organización

Tool `GITHUB_COPILOT_SPACES_ADD_COLLABORATOR_FOR_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_ADD_COLLABORATOR_FOR_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. La organización no tiene Copilot Spaces.

Da acceso a una persona o equipo a un Copilot Space de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_ADD_COLLABORATOR_FOR_ORG
label: Añadir colaborador a un Space de la organización
description: Da acceso a una persona o equipo a un Copilot Space de la organización.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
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

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_CANCEL_COPILOT_SEAT_ASSIGNMENT_FOR_TEAMS"
nombre: "Retirar asientos de Copilot a equipos"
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
  - "Retirar asientos de Copilot a equipos"
---

# Retirar asientos de Copilot a equipos

Tool `GITHUB_COPILOT_CANCEL_COPILOT_SEAT_ASSIGNMENT_FOR_TEAMS` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_CANCEL_COPILOT_SEAT_ASSIGNMENT_FOR_TEAMS`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. Los equipos van en `selected_teams`.

Cancela los asientos de Copilot de los equipos indicados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_CANCEL_COPILOT_SEAT_ASSIGNMENT_FOR_TEAMS
label: Retirar asientos de Copilot a equipos
description: Cancela los asientos de Copilot de los equipos indicados.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
args:
  selected_teams: ["core"]
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Los equipos pierden el acceso a Copilot.

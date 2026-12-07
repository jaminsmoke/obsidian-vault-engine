---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_ADD_COPILOT_SEATS_FOR_USERS"
nombre: "Asignar asientos de Copilot a personas"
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
  - "Asignar asientos de Copilot a personas"
---

# Asignar asientos de Copilot a personas

Tool `GITHUB_COPILOT_ADD_COPILOT_SEATS_FOR_USERS` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_ADD_COPILOT_SEATS_FOR_USERS`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. Las cuentas van en `selected_usernames` porque el formulario envía texto.

Asigna asientos de Copilot Business a las cuentas indicadas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_ADD_COPILOT_SEATS_FOR_USERS
label: Asignar asientos de Copilot a personas
description: Asigna asientos de Copilot Business a las cuentas indicadas.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
args:
  selected_usernames: ["jaminsmoke"]
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

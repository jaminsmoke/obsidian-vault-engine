---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_UPDATE_ORGANIZATION_CODE_REVIEW_SETTINGS"
nombre: "Esfuerzo de revisión de la organización"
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
  - "Esfuerzo de revisión de la organización"
---

# Esfuerzo de revisión de la organización

Tool `GITHUB_COPILOT_UPDATE_ORGANIZATION_CODE_REVIEW_SETTINGS` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_UPDATE_ORGANIZATION_CODE_REVIEW_SETTINGS`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Fija el esfuerzo por defecto con el que Copilot revisa los pull requests.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_UPDATE_ORGANIZATION_CODE_REVIEW_SETTINGS
label: Esfuerzo de revisión de la organización
description: Fija el esfuerzo por defecto con el que Copilot revisa los pull requests.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: default_review_effort
    label: "Esfuerzo"
    type: select
    default: balanced
    options:
      - "adaptive"
      - "lite"
      - "balanced"
      - "max"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

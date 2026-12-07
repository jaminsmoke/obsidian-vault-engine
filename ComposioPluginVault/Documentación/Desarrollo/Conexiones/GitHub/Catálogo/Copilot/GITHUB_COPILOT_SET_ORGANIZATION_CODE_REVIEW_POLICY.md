---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_POLICY"
nombre: "Activar la revisión de código de Copilot"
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
  - "Activar la revisión de código de Copilot"
---

# Activar la revisión de código de Copilot

Tool `GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_POLICY` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_POLICY`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Habilita o deshabilita la revisión automática de Copilot en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SET_ORGANIZATION_CODE_REVIEW_POLICY
label: Activar la revisión de código de Copilot
description: Habilita o deshabilita la revisión automática de Copilot en la organización.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: state
    label: "Estado"
    type: select
    default: disabled
    options:
      - "enabled"
      - "disabled"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `enabled` Copilot revisa los pull requests de la organización y consume cuota.

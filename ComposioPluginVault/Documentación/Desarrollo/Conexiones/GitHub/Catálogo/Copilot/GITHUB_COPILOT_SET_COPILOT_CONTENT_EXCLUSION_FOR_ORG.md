---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SET_COPILOT_CONTENT_EXCLUSION_FOR_ORG"
nombre: "Exclusiones de contenido de Copilot"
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
  - "Exclusiones de contenido de Copilot"
---

# Exclusiones de contenido de Copilot

Tool `GITHUB_COPILOT_SET_COPILOT_CONTENT_EXCLUSION_FOR_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SET_COPILOT_CONTENT_EXCLUSION_FOR_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. El cuerpo es una lista de patrones separados por saltos de línea.

Define los patrones de rutas que Copilot no puede leer en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SET_COPILOT_CONTENT_EXCLUSION_FOR_ORG
label: Exclusiones de contenido de Copilot
description: Define los patrones de rutas que Copilot no puede leer en la organización.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: body
    label: "Patrones de exclusión"
    type: textarea
    placeholder: "**/*.env\nsecrets/**"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

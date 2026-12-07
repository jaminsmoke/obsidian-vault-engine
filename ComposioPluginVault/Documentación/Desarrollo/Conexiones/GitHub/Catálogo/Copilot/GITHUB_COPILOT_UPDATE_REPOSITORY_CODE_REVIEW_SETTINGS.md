---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_UPDATE_REPOSITORY_CODE_REVIEW_SETTINGS"
nombre: "Ajustes de revisión de un repositorio"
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
  - "Ajustes de revisión de un repositorio"
---

# Ajustes de revisión de un repositorio

Tool `GITHUB_COPILOT_UPDATE_REPOSITORY_CODE_REVIEW_SETTINGS` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_UPDATE_REPOSITORY_CODE_REVIEW_SETTINGS`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Cambia el esfuerzo, el filtro de severidad y las funciones de revisión del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_UPDATE_REPOSITORY_CODE_REVIEW_SETTINGS
label: Ajustes de revisión de un repositorio
description: Cambia el esfuerzo, el filtro de severidad y las funciones de revisión del repositorio.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: hibernation-harness
  - key: review_effort
    label: "Esfuerzo"
    type: select
    default: balanced
    options:
      - "adaptive"
      - "lite"
      - "balanced"
      - "max"
  - key: severity_filter
    label: "Filtro de severidad"
    type: select
    default: no_filter
    options:
      - "no_filter"
      - "low"
      - "low_and_medium"
  - key: cross_repo_context_enabled
    label: "Contexto entre repositorios"
    type: checkbox
    default: true
  - key: custom_instructions_enabled
    label: "Instrucciones propias"
    type: checkbox
    default: true
  - key: mcp_enabled
    label: "Servidores MCP"
    type: checkbox
    default: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

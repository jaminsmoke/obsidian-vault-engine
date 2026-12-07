---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_DISABLE_COPILOT_CODING_AGENT_FOR_REPO_IN_ORG"
nombre: "Desactivar el agente de código en un repositorio"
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
  - "Desactivar el agente de código en un repositorio"
---

# Desactivar el agente de código en un repositorio

Tool `GITHUB_COPILOT_DISABLE_COPILOT_CODING_AGENT_FOR_REPO_IN_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_DISABLE_COPILOT_CODING_AGENT_FOR_REPO_IN_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. Necesita el id numérico del repositorio, no su nombre.

Quita el repositorio de la lista del agente de código de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_DISABLE_COPILOT_CODING_AGENT_FOR_REPO_IN_ORG
label: Desactivar el agente de código en un repositorio
description: Quita el repositorio de la lista del agente de código de la organización.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: repository_id
    label: "Id del repositorio"
    type: number
    required: true
    placeholder: "Ej. 1082403900"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El agente deja de poder abrir PR en ese repositorio.

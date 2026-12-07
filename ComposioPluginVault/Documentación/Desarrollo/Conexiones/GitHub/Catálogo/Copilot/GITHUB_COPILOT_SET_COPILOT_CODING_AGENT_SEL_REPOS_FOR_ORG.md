---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_SEL_REPOS_FOR_ORG"
nombre: "Repositorios concretos del agente de código"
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
  - "Repositorios concretos del agente de código"
---

# Repositorios concretos del agente de código

Tool `GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_SEL_REPOS_FOR_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_SEL_REPOS_FOR_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. Los ids van en `selected_repository_ids`; una lista vacía deja el agente sin repositorios.

Fija la lista de repositorios donde el agente puede trabajar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_SEL_REPOS_FOR_ORG
label: Repositorios concretos del agente de código
description: Fija la lista de repositorios donde el agente puede trabajar.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
args:
  selected_repository_ids: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

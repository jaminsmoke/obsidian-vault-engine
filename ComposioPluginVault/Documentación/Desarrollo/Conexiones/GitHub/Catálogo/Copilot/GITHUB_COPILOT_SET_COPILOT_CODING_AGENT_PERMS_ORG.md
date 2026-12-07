---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_PERMS_ORG"
nombre: "Política de repositorios del agente de código"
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
  - "Política de repositorios del agente de código"
---

# Política de repositorios del agente de código

Tool `GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_PERMS_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_PERMS_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Decide si el agente de código puede actuar en todos los repositorios, en algunos o en ninguno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SET_COPILOT_CODING_AGENT_PERMS_ORG
label: Política de repositorios del agente de código
description: Decide si el agente de código puede actuar en todos los repositorios, en algunos o en ninguno.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: enabled_repositories
    label: "Repositorios"
    type: select
    default: selected
    options:
      - "all"
      - "selected"
      - "none"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `all` el agente puede abrir cambios en cualquier repositorio de la organización.

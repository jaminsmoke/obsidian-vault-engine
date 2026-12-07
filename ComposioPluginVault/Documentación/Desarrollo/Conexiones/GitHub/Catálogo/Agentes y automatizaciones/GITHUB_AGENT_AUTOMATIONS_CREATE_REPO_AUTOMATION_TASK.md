---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION_TASK"
nombre: "Ejecutar una automatización"
familia: "Agentes y automatizaciones"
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
  - "Ejecutar una automatización"
---

# Ejecutar una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION_TASK` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION_TASK`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el endpoint está en vista previa. Con `event: manual` se dispara a mano; `context` añade datos a la ejecución.

Lanza una ejecución de una automatización existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION_TASK
label: Ejecutar una automatización
description: Lanza una ejecución de una automatización existente.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: automation_id
    label: "ID de la automatización"
    required: true
  - key: event
    label: "Evento"
    required: true
    default: "manual"
  - key: context
    label: "Contexto"
    type: textarea
```

> [!warning] Escritura
> Ejecuta el agente de inmediato y consume cuota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

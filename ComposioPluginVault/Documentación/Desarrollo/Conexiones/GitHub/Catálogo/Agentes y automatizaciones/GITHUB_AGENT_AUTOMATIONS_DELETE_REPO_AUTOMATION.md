---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_DELETE_REPO_AUTOMATION"
nombre: "Borrar una automatización"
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
  - "Borrar una automatización"
---

# Borrar una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_DELETE_REPO_AUTOMATION` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_DELETE_REPO_AUTOMATION`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el endpoint está en vista previa. Solo borra automatizaciones personales; el historial de tareas ya ejecutadas no se elimina.

Elimina una automatización del agente de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_AUTOMATIONS_DELETE_REPO_AUTOMATION
label: Borrar una automatización
description: Elimina una automatización del agente de un repositorio.
submit: Borrar automatización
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
```

> [!danger] Escritura destructiva
> La automatización deja de existir y no se puede recuperar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

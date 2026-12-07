---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_EDIT_REPO_AUTOMATION"
nombre: "Editar una automatización"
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
  - "Editar una automatización"
---

# Editar una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_EDIT_REPO_AUTOMATION` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_EDIT_REPO_AUTOMATION`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el endpoint está en vista previa. Solo edita automatizaciones **personales** tuyas; los campos omitidos conservan su valor.

Cambia el nombre, la instrucción o el estado de una automatización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_AUTOMATIONS_EDIT_REPO_AUTOMATION
label: Editar una automatización
description: Cambia el nombre, la instrucción o el estado de una automatización.
submit: Guardar automatización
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
  - key: name
    label: "Nombre"
  - key: prompt
    label: "Instrucción"
    type: textarea
  - key: enabled
    label: "Activa"
    type: checkbox
    default: "true"
```

> [!warning] Escritura
> Puede activar o desactivar ejecuciones automáticas del agente. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION"
nombre: "Crear una automatización"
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
  - "Crear una automatización"
---

# Crear una automatización

Tool `GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el endpoint está en vista previa. `tools` y `triggers` son objetos y listas que van en `args`; `type: personal` la deja privada y `shared` la comparte.

Crea una automatización del agente en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_AUTOMATIONS_CREATE_REPO_AUTOMATION
label: Crear una automatización
description: Crea una automatización del agente en un repositorio.
submit: Crear automatización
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
  - key: name
    label: "Nombre"
    required: true
    default: "Revisar notas nuevas"
  - key: prompt
    label: "Instrucción"
    type: textarea
    required: true
    default: "Revisa las notas nuevas y sugiere enlaces"
  - key: type
    label: "Tipo"
    type: select
    options:
      - personal
      - shared
    default: "personal"
  - key: model
    label: "Modelo"
  - key: enabled
    label: "Activa"
    type: checkbox
    default: "true"
args:
  triggers:
    - event: push
```

> [!warning] Escritura
> Una automatización activa ejecuta el agente sin intervención y consume cuota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

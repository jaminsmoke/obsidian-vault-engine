---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_TASKS_CREATE_TASK_IN_REPO"
nombre: "Lanzar una tarea de Copilot"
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
  - "Lanzar una tarea de Copilot"
---

# Lanzar una tarea de Copilot

Tool `GITHUB_AGENT_TASKS_CREATE_TASK_IN_REPO` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_TASKS_CREATE_TASK_IN_REPO`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el endpoint está en vista previa. Consume cuota de Copilot; `create_pull_request` decide si abre PR con el resultado y `base_ref` la rama de partida.

Inicia una tarea del agente de Copilot en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_TASKS_CREATE_TASK_IN_REPO
label: Lanzar una tarea de Copilot
description: Inicia una tarea del agente de Copilot en un repositorio.
submit: Lanzar tarea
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
  - key: prompt
    label: "Instrucción"
    type: textarea
    required: true
    default: "Añade una nota de prueba"
  - key: base_ref
    label: "Rama base"
    default: "main"
  - key: model
    label: "Modelo"
  - key: create_pull_request
    label: "Abrir pull request"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Crea trabajo real en el repositorio (rama, commits y quizá un PR) y gasta cuota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

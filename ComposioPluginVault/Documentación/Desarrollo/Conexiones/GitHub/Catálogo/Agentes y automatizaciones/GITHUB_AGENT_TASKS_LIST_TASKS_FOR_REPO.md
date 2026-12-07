---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO"
nombre: "Listar tareas del agente de un repositorio"
familia: "Agentes y automatizaciones"
tipo: "lectura"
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
  - "Listar tareas del agente de un repositorio"
---

# Listar tareas del agente de un repositorio

Tool `GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo tareas de ese repositorio; `state` filtra por estado.

Lista las tareas del agente de Copilot en un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "tasks": [] }`: no hay tareas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_TASKS_LIST_TASKS_FOR_REPO
label: Listar tareas del agente de un repositorio
description: Lista las tareas del agente de Copilot en un repositorio.
submit: Listar tareas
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
```

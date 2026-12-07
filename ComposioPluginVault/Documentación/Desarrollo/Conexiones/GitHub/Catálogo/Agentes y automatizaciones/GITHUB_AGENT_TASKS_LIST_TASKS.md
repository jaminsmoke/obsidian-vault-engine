---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_TASKS_LIST_TASKS"
nombre: "Listar tareas del agente"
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
  - "Listar tareas del agente"
---

# Listar tareas del agente

Tool `GITHUB_AGENT_TASKS_LIST_TASKS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_TASKS_LIST_TASKS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `state` y `since` filtran por estado y fecha; sin tareas la lista llega vacía.

Lista las tareas del agente de Copilot de la cuenta.

> [!note] Respuesta verificada
> Devuelve `{ "tasks": [] }`: la cuenta no tiene tareas de agente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_TASKS_LIST_TASKS
label: Listar tareas del agente
description: Lista las tareas del agente de Copilot de la cuenta.
submit: Listar tareas
result: notice
fields:
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```

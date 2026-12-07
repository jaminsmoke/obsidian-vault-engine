---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_LIST_REPO_VARIABLES"
nombre: "Listar variables de agente del repositorio"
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
  - "Listar variables de agente del repositorio"
---

# Listar variables de agente del repositorio

Tool `GITHUB_AGENTS_LIST_REPO_VARIABLES` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_LIST_REPO_VARIABLES`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo se listan las variables de agente, no las de Actions.

Lista las variables de agente de un repositorio.

> [!note] Respuesta verificada
> En `jaminsmoke/obsidian-composio-tools` devuelve `{ "total_count": 0, "variables": [] }`: no hay variables de agente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_LIST_REPO_VARIABLES
label: Listar variables de agente del repositorio
description: Lista las variables de agente de un repositorio.
submit: Listar variables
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

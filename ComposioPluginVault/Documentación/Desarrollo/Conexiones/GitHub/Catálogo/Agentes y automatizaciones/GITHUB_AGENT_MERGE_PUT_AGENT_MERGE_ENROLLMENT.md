---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_MERGE_PUT_AGENT_MERGE_ENROLLMENT"
nombre: "Activar Agent Merge en un PR"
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
  - "Activar Agent Merge en un PR"
---

# Activar Agent Merge en un PR

Tool `GITHUB_AGENT_MERGE_PUT_AGENT_MERGE_ENROLLMENT` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_MERGE_PUT_AGENT_MERGE_ENROLLMENT`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el endpoint está en vista previa. `allowed_actions` es una lista cerrada de acciones que Copilot puede hacer sola y va en `args`.

Habilita Agent Merge y limita las acciones permitidas en un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_MERGE_PUT_AGENT_MERGE_ENROLLMENT
label: Activar Agent Merge en un PR
description: Habilita Agent Merge y limita las acciones permitidas en un pull request.
submit: Guardar configuración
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
  - key: pull_number
    label: "Número de PR"
    type: number
    required: true
args:
  allowed_actions:
    - approve
    - merge
```

> [!warning] Escritura
> Autoriza a Copilot a actuar sobre el PR (aprobar, fusionar) sin tu visto bueno en cada paso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_MERGE_DELETE_AGENT_MERGE_ENROLLMENT"
nombre: "Desactivar Agent Merge en un PR"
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
  - "Desactivar Agent Merge en un PR"
---

# Desactivar Agent Merge en un PR

Tool `GITHUB_AGENT_MERGE_DELETE_AGENT_MERGE_ENROLLMENT` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_MERGE_DELETE_AGENT_MERGE_ENROLLMENT`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Desactivar no exige cumplir los requisitos de inscripción; el PR vuelve al flujo manual.

Retira Agent Merge de un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_MERGE_DELETE_AGENT_MERGE_ENROLLMENT
label: Desactivar Agent Merge en un PR
description: Retira Agent Merge de un pull request.
submit: Desactivar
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
```

> [!warning] Escritura
> Devuelve el PR al flujo manual; es reversible volviendo a activarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_WORKFLOW_USAGE"
nombre: "Get workflow usage"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Consumo de un workflow"
---

# Consumo de un workflow

Tool `GITHUB_GET_WORKFLOW_USAGE` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_WORKFLOW_USAGE`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: El workflow `CI` solo ejecuta jobs Ubuntu, pero su `billable` llega vacío porque el consumo de los repositorios públicos no se factura; con tráfico facturable aparecen las claves por sistema.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_WORKFLOW_USAGE
path: billable.UBUNTU.total_ms
label: Ms en Ubuntu
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  workflow_id: "442832947"
```

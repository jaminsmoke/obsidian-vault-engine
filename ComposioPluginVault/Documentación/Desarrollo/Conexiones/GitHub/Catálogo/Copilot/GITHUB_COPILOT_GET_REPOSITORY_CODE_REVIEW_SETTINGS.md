---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_GET_REPOSITORY_CODE_REVIEW_SETTINGS"
nombre: "Ajustes de revisión de código del repositorio"
familia: "Copilot"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Ajustes de revisión de código del repositorio"
---

# Ajustes de revisión de código del repositorio

Tool `GITHUB_COPILOT_GET_REPOSITORY_CODE_REVIEW_SETTINGS` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_GET_REPOSITORY_CODE_REVIEW_SETTINGS`
- **Familia**: Copilot
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los valores de la respuesta
- **Limitaciones**: `review_effort.configured` viene a `null` cuando el repositorio no fija un esfuerzo y hereda el de la organización (`effective`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_COPILOT_GET_REPOSITORY_CODE_REVIEW_SETTINGS
label: Ajustes de revisión de código del repositorio
refresh: manual
props:
  - path: review_effort.effective
    label: "Esfuerzo efectivo"
  - path: review_effort.configured
    label: "Esfuerzo configurado"
  - path: severity_filter
    label: "Filtro de severidad"
  - path: cross_repo_context_enabled
    label: "Contexto entre repositorios"
  - path: custom_instructions_enabled
    label: "Instrucciones propias"
  - path: mcp_enabled
    label: "Servidores MCP"
args:
  owner: jaminsmoke
  repo: hibernation-harness
```

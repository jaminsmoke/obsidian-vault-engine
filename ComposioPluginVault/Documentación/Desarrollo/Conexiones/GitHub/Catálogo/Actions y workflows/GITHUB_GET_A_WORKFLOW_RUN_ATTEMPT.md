---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_WORKFLOW_RUN_ATTEMPT"
nombre: "Get a workflow run attempt"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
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
  - "Intento de ejecución"
---

# Consultar un intento de ejecución

Tool `GITHUB_GET_A_WORKFLOW_RUN_ATTEMPT` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_WORKFLOW_RUN_ATTEMPT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Si el intento no existe GitHub responde 404; `exclude_pull_requests` recorta el bloque `pull_requests` de la respuesta.

> [!note] Respuesta verificada
> Si el intento no existe GitHub responde 404; exclude_pull_requests recorta el bloque pull_requests de la respuesta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_WORKFLOW_RUN_ATTEMPT
label: Intento de ejecución
refresh: manual
props:
  - path: name
    label: Workflow
  - path: run_attempt
    label: Intento
  - path: status
    label: Estado
  - path: conclusion
    label: Resultado
  - path: head_branch
    label: Rama
  - path: created_at
    label: Inicio
    format: date
  - path: html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  run_id: "47710616899"
  attempt_number: 1
```

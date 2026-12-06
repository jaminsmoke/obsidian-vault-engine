---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_WORKFLOW_RUN"
nombre: "Get a workflow run"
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
  - "Ejecución de workflow"
---

# Consultar una ejecución

Tool `GITHUB_GET_A_WORKFLOW_RUN` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: La respuesta completa incluye `actor`, `repository` y todas las URL de la API; conviene elegir pocos campos. `conclusion` viene `null` mientras la ejecución sigue en curso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_WORKFLOW_RUN
label: Ejecución
refresh: manual
props:
  - path: name
    label: Workflow
  - path: display_title
    label: Título
  - path: run_number
    label: Número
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
```

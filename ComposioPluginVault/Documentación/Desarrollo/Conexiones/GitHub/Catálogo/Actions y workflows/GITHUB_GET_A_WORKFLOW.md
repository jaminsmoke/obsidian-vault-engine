---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_WORKFLOW"
nombre: "Get a workflow"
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
  - "Workflow"
---

# Consultar un workflow

Tool `GITHUB_GET_A_WORKFLOW` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_WORKFLOW`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Acepta `workflow_id` numérico o el nombre del archivo (`ci.yml`) en `workflow_name`; si no se pasa ninguno, la tool no sabe qué workflow devolver.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_WORKFLOW
label: Workflow
refresh: manual
props:
  - path: name
    label: Nombre
  - path: path
    label: Archivo
  - path: state
    label: Estado
  - path: id
    label: ID
  - path: html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  workflow_id: "442832947"
```

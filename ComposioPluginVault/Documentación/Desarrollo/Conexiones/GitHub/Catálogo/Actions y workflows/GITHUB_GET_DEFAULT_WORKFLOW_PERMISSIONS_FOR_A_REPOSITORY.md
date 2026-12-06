---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY"
nombre: "Get default workflow permissions for a repository"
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
  - "Permisos por defecto de workflows"
---

# Permisos por defecto de workflows (repositorio)

Tool `GITHUB_GET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `read` es el valor restrictivo recomendado; `write` deja que cualquier workflow modifique el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_DEFAULT_WORKFLOW_PERMISSIONS_FOR_A_REPOSITORY
label: Permisos por defecto
refresh: manual
props:
  - path: default_workflow_permissions
    label: Permisos del token
  - path: can_approve_pull_request_reviews
    label: Puede aprobar revisiones
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

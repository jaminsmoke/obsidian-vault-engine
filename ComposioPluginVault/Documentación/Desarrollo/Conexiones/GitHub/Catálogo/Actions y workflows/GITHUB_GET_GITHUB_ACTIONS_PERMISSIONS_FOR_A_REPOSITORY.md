---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY"
nombre: "Get GitHub Actions permissions for a repository"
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
  - "Permisos de Actions"
---

# Permisos de Actions (repositorio)

Tool `GITHUB_GET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `allowed_actions: all` indica que no hay restricción; con restricción aparecen `selected` o `local_only` y los detalles quedan en [[GITHUB_GET_REPO_ALLOWED_ACTIONS]].

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_GITHUB_ACTIONS_PERMISSIONS_FOR_A_REPOSITORY
label: Permisos de Actions
refresh: manual
props:
  - path: enabled
    label: Habilitado
  - path: allowed_actions
    label: Acciones permitidas
  - path: sha_pinning_required
    label: Exigir SHA fijado
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

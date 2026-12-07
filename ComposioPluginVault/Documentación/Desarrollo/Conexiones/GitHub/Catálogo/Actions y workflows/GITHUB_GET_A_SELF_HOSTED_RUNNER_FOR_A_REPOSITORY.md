---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY"
nombre: "Get a self hosted runner for a repository"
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
  - "Runner self-hosted"
---

# Runner self-hosted del repositorio

Tool `GITHUB_GET_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: El repositorio no tiene runners propios; GitHub devuelve un objeto genérico (`GitHub Actions 1`, `offline`, `version: null`) en vez de un 404, y la lista de runners confirma `total_count: 0`.

> [!note] Respuesta verificada
> El repositorio no tiene runners propios; GitHub devuelve un objeto genérico (GitHub Actions 1, offline, version: null) en vez de un 404, y la lista de runners confirma total_count: 0.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_SELF_HOSTED_RUNNER_FOR_A_REPOSITORY
label: Runner
refresh: manual
props:
  - path: name
    label: Nombre
  - path: status
    label: Estado
  - path: busy
    label: Ocupado
  - path: os
    label: Sistema
  - path: version
    label: Versión
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  runner_id: "1"
```

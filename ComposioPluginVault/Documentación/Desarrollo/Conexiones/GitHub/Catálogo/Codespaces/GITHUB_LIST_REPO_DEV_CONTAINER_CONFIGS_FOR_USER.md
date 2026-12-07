---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_DEV_CONTAINER_CONFIGS_FOR_USER"
nombre: "Dev containers usados por la cuenta en un repositorio"
familia: "Codespaces"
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
  - "Dev containers usados por la cuenta en un repositorio"
---

# Dev containers usados por la cuenta en un repositorio

Tool `GITHUB_LIST_REPO_DEV_CONTAINER_CONFIGS_FOR_USER` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_DEV_CONTAINER_CONFIGS_FOR_USER`
- **Familia**: Codespaces
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el total de configuraciones
- **Limitaciones**: Solo lista los dev containers que la cuenta ha usado o aceptado en ese repositorio; aquí no hay ninguno, así que `devcontainers` llega vacío con `total_count: 0`.

Lista las configuraciones de dev container que la cuenta ha usado en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_REPO_DEV_CONTAINER_CONFIGS_FOR_USER
label: Dev containers usados en el repositorio
refresh: manual
props:
  - path: total_count
    label: Total
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

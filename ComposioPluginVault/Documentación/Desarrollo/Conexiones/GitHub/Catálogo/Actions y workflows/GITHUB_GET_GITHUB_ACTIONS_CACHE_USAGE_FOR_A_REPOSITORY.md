---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GITHUB_ACTIONS_CACHE_USAGE_FOR_A_REPOSITORY"
nombre: "Get github actions cache usage for a repository"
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
  - "Uso de caché"
---

# Uso de caché de Actions (repositorio)

Tool `GITHUB_GET_GITHUB_ACTIONS_CACHE_USAGE_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GITHUB_ACTIONS_CACHE_USAGE_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Con `active_caches_count: 0` el repositorio no tiene cachés guardadas; los bytes se muestran en crudo, sin formatear.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_GITHUB_ACTIONS_CACHE_USAGE_FOR_A_REPOSITORY
label: Uso de caché
refresh: manual
props:
  - path: full_name
    label: Repositorio
  - path: active_caches_count
    label: Cachés activas
  - path: active_caches_size_in_bytes
    label: Bytes
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

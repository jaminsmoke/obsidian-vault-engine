---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_AVAILABLE_MACHINE_TYPES_FOR_A_REPOSITORY"
nombre: "List available machine types for a repository"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - table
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
  - "Máquinas disponibles para el repositorio"
---

# Máquinas disponibles para el repositorio

Tool `GITHUB_LIST_AVAILABLE_MACHINE_TYPES_FOR_A_REPOSITORY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_AVAILABLE_MACHINE_TYPES_FOR_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: La lista depende del plan y de la configuración de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_AVAILABLE_MACHINE_TYPES_FOR_A_REPOSITORY
path: machines
label: Tipos de máquina
limit: 10
empty: Sin máquinas disponibles.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Descripción
    path: display_name
  - label: CPUs
    path: cpus
    format: number
  - label: Sistema
    path: operating_system
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

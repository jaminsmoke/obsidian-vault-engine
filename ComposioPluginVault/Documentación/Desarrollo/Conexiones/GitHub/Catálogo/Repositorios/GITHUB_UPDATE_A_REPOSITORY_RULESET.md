---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_REPOSITORY_RULESET"
nombre: "Update a repository ruleset"
familia: "Repositorios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Actualizar un ruleset de repositorio"
---

# Actualizar un ruleset de repositorio

Tool `GITHUB_UPDATE_A_REPOSITORY_RULESET` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_REPOSITORY_RULESET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con el `ruleset_id` real y confirmación
- **Limitaciones**: Actualización parcial: solo cambia los campos que rellenes. `ruleset_id` es el identificador numérico del ruleset, no su nombre; puedes obtenerlo con `GITHUB_LIST_REPOSITORY_RULESETS`. `rules` y `bypass_actors` se envían como texto JSON, y las listas de conditions se omiten. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_A_REPOSITORY_RULESET
label: Actualizar un ruleset de repositorio
submit: Ejecutar
description: Cambia nombre, aplicación, reglas o bypass de un ruleset existente.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: ruleset_id
  label: ID del ruleset
  type: number
  required: true
- key: name
  label: Nombre nuevo
- key: target
  label: Objetivo
  type: select
  options:
    - branch
    - tag
- key: enforcement
  label: Aplicación
  type: select
  options:
    - active
    - disabled
    - evaluate
- key: rules
  label: Reglas (JSON)
  type: textarea
  placeholder: '[{"type": "pull_request", "parameters": {"required_approving_review_count": 2}}]'
- key: bypass_actors
  label: Actores con bypass (JSON)
  type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración y confirmación antes de llamar a la tool. Cambiar `enforcement` a `active` puede bloquear pushes y merges reales. No se ejecutó durante la documentación.

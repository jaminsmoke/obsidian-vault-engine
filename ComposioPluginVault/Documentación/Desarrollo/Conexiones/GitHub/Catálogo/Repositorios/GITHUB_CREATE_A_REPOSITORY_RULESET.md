---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_RULESET"
nombre: "Create a repository ruleset"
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
  - "Crear un ruleset de repositorio"
---

# Crear un ruleset de repositorio

Tool `GITHUB_CREATE_A_REPOSITORY_RULESET` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_RULESET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con nombre, enforcement y reglas
- **Limitaciones**: `rules` y `bypass_actors` se envían como texto JSON. `conditions__ref__name__include` y `conditions__ref__name__exclude` son listas y se omiten del formulario. En un repositorio privado sin plan de pago la creación responde 403 («Upgrade to GitHub Pro or make this repository public to enable this feature»); funciona en repositorios públicos. `enforcement: evaluate` solo funciona en GitHub Enterprise. Requiere permisos de administración del repositorio. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_RULESET
label: Crear un ruleset de repositorio
submit: Ejecutar
description: Crea un ruleset para ramas o tags del repositorio.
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
- key: name
  label: Nombre del ruleset
  placeholder: proteger-main
  required: true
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
  required: true
- key: rules
  label: Reglas (JSON)
  type: textarea
  placeholder: '[{"type": "creation"}, {"type": "deletion"}]'
- key: bypass_actors
  label: Actores con bypass (JSON)
  type: textarea
  placeholder: '[{"actor_id": 1, "actor_type": "Team", "bypass_mode": "always"}]'
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración y confirmación antes de llamar a la tool. Un ruleset `active` puede bloquear pushes y merges reales en el repositorio. No se ejecutó durante la documentación.

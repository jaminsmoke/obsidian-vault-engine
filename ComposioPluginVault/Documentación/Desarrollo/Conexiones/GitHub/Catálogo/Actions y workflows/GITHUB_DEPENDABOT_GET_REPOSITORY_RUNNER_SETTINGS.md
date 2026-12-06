---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_GET_REPOSITORY_RUNNER_SETTINGS"
nombre: "Get repository Dependabot runner settings"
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
  - "Runner de Dependabot"
---

# Runner de Dependabot del repositorio

Tool `GITHUB_DEPENDABOT_GET_REPOSITORY_RUNNER_SETTINGS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_GET_REPOSITORY_RUNNER_SETTINGS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `runner_type: standard` significa runner alojado por GitHub; `runner_group` viene `null` y `runner_labels` vacío cuando no hay etiquetas propias.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_DEPENDABOT_GET_REPOSITORY_RUNNER_SETTINGS
label: Runner de Dependabot
refresh: manual
props:
  - path: runner_type
    label: Tipo de runner
  - path: runner_group
    label: Grupo
  - path: runner_labels.0
    label: Etiqueta
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

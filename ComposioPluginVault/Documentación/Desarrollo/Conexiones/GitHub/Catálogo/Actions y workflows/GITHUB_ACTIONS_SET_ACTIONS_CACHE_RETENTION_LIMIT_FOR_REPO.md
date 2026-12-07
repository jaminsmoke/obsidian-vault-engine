---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_REPO"
nombre: "Fijar la retención de caché"
familia: "Actions y workflows"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Fijar la retención de caché"
---

# Fijar la retención de caché

Tool `GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_REPO` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `max_cache_retention_days` se cuenta en días y no puede superar el límite de la organización; los tokens OAuth y personales no pueden cambiar este ajuste.

Define cuántos días se conservan las cachés de Actions del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_REPO
label: Fijar la retención de caché
description: Define cuántos días se conservan las cachés de Actions del repositorio.
submit: Guardar retención
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: max_cache_retention_days
    label: "Días de retención"
    type: number
    required: true
    default: "7"
```

> [!warning] Escritura
> Un valor bajo borra cachés antes y encarece los runs; uno alto consume cuota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

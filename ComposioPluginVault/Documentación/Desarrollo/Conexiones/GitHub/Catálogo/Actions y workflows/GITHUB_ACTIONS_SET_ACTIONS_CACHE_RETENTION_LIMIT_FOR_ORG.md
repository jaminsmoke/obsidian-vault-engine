---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_ORG"
nombre: "Retención de caché de la organización"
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
  - "Retención de caché de la organización"
---

# Retención de caché de la organización

Tool `GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `max_cache_retention_days` no puede superar el máximo de la organización; los tokens OAuth y personales no pueden cambiarlo.

Define cuántos días se conservan las cachés de Actions de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_ACTIONS_CACHE_RETENTION_LIMIT_FOR_ORG
label: Retención de caché de la organización
description: Define cuántos días se conservan las cachés de Actions de la organización.
submit: Guardar retención
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: max_cache_retention_days
    label: "Días de retención"
    type: number
    required: true
    default: "7"
```

> [!warning] Escritura
> Un valor bajo borra cachés antes y encarece los runs de todos los repositorios. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

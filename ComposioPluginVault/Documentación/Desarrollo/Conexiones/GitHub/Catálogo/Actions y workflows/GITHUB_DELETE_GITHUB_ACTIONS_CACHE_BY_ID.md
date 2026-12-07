---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_GITHUB_ACTIONS_CACHE_BY_ID"
nombre: "Borrar una caché"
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
  - "Borrar una caché"
---

# Borrar una caché

Tool `GITHUB_DELETE_GITHUB_ACTIONS_CACHE_BY_ID` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_GITHUB_ACTIONS_CACHE_BY_ID`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `cache_id` es el id de la caché; el siguiente run que la necesite la reconstruye desde cero, más lento.

Elimina una caché de Actions de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_GITHUB_ACTIONS_CACHE_BY_ID
label: Borrar una caché
description: Elimina una caché de Actions de un repositorio.
submit: Borrar caché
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
  - key: cache_id
    label: "ID de la caché"
    type: number
    required: true
    default: "123456789"
```

> [!danger] Escritura destructiva
> El próximo workflow reconstruye la caché, con más minutos de cómputo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

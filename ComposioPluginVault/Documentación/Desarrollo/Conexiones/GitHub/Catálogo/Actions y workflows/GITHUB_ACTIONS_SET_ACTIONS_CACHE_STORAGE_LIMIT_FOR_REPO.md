---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_REPO"
nombre: "Tamaño de caché de un repositorio"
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
  - "Tamaño de caché de un repositorio"
---

# Tamaño de caché de un repositorio

Tool `GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_REPO` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_REPO`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El valor no puede superar el límite de la organización; `max_cache_size_gb` se cuenta en GB enteros.

Define el límite de almacenamiento de caché de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_REPO
label: Tamaño de caché de un repositorio
description: Define el límite de almacenamiento de caché de un repositorio.
submit: Guardar límite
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
  - key: max_cache_size_gb
    label: "Límite en GB"
    type: number
    required: true
    default: "2"
```

> [!warning] Escritura
> Al llenarse, las cachés más antiguas del repositorio se desalojan. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_ORG"
nombre: "Tamaño de caché de la organización"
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
  - "Tamaño de caché de la organización"
---

# Tamaño de caché de la organización

Tool `GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `max_cache_size_gb` es el total de caché que puede ocupar la organización; al llenarse, las cachés más antiguas se desalojan solas.

Define el límite total de almacenamiento de caché de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_ACTIONS_CACHE_STORAGE_LIMIT_FOR_ORG
label: Tamaño de caché de la organización
description: Define el límite total de almacenamiento de caché de la organización.
submit: Guardar límite
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: max_cache_size_gb
    label: "Límite en GB"
    type: number
    required: true
    default: "10"
```

> [!warning] Escritura
> Bajar el límite desaloja cachés existentes y provoca reconstrucciones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PULL_REQUEST_REVIEW_PROTECTION"
nombre: "Quitar la protección de revisiones"
familia: "Pull requests"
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
  - "Quitar la protección de revisiones"
---

# Quitar la protección de revisiones

Tool `GITHUB_DELETE_PULL_REQUEST_REVIEW_PROTECTION` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PULL_REQUEST_REVIEW_PROTECTION`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Elimina la exigencia de revisiones en la rama: a partir de ahí se puede fusionar sin aprobación. La rama debe tener la protección configurada.

Elimina la protección que exige revisiones aprobatorias en una rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PULL_REQUEST_REVIEW_PROTECTION
label: Quitar la protección de revisiones
description: Elimina la protección que exige revisiones aprobatorias en una rama.
submit: Quitar protección
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: branch
    label: "Rama"
    required: true
    default: "main"
```

> [!danger] Escritura
> Destructiva: permite fusionar sin revisión en esa rama. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

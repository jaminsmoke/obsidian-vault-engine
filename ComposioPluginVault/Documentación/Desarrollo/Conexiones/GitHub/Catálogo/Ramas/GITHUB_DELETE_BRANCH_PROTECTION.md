---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_BRANCH_PROTECTION"
nombre: "Borrar la protección de una rama"
familia: "Ramas"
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
  - "Borrar la protección de una rama"
---

# Borrar la protección de una rama

Tool `GITHUB_DELETE_BRANCH_PROTECTION` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_BRANCH_PROTECTION`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Elimina **todas** las reglas de la rama y no se puede deshacer; la rama debe tener protección activa o responde 404.

Elimina todas las reglas de protección de una rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_BRANCH_PROTECTION
label: Borrar la protección de una rama
description: Elimina todas las reglas de protección de una rama.
submit: Borrar protección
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
> Destructiva: la rama queda sin revisiones obligatorias, sin checks y abierta a force push. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REFERENCE"
nombre: "Borrar una referencia"
familia: "Commits y git"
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
  - "Borrar una referencia"
---

# Borrar una referencia

Tool `GITHUB_DELETE_A_REFERENCE` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REFERENCE`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `ref` puede ser el nombre corto de una rama o el prefijo completo; el borrado es idempotente, pero los PRs abiertos contra ella quedan sin base.

Elimina una rama o un tag del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_REFERENCE
label: Borrar una referencia
description: Elimina una rama o un tag del repositorio.
submit: Borrar referencia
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
  - key: ref
    label: "Referencia"
    required: true
    default: "prueba-git"
```

> [!danger] Escritura
> Destructiva: si es una rama, pueden perderse commits no fusionados y cerrarse PRs. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

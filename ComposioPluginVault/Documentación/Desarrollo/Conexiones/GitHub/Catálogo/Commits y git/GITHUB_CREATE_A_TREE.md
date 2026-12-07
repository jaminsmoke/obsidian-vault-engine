---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_TREE"
nombre: "Crear un árbol"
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
  - "Crear un árbol"
---

# Crear un árbol

Tool `GITHUB_CREATE_A_TREE` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_TREE`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `tree` es la lista de entradas (ruta, modo, tipo y SHA del blob) y va en `args`; `base_tree` parte de un árbol existente en vez de crearlo desde cero.

Crea un objeto árbol de git con la estructura de archivos indicada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_TREE
label: Crear un árbol
description: Crea un objeto árbol de git con la estructura de archivos indicada.
submit: Crear árbol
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
  - key: base_tree
    label: "SHA del árbol base"
args:
  tree:
    - path: docs/ejemplo.md
      mode: "100644"
      type: blob
      sha: 72b41822008e4268c6d2f79254556fc4ba02c81e
```

> [!warning] Escritura
> Crea un objeto de árbol que solo cobra efecto al referenciarlo desde un commit. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

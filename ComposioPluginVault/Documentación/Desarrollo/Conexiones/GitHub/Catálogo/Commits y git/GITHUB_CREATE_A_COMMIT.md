---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_COMMIT"
nombre: "Crear un commit"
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
  - "Crear un commit"
---

# Crear un commit

Tool `GITHUB_CREATE_A_COMMIT` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_COMMIT`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Exige el SHA de un árbol existente y **no mueve la rama**: hay que actualizar la referencia después. `parents` va en `args` porque es una lista de SHAs.

Crea un objeto commit a partir de un árbol y unos padres existentes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_COMMIT
label: Crear un commit
description: Crea un objeto commit a partir de un árbol y unos padres existentes.
submit: Crear commit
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
  - key: message
    label: "Mensaje"
    type: textarea
    required: true
  - key: tree
    label: "SHA del árbol"
    required: true
args:
  parents:
    - 72b41822008e4268c6d2f79254556fc4ba02c81e
```

> [!warning] Escritura
> Crea un commit, pero no cambia ninguna rama hasta que se actualice su referencia. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_COMMIT_COMMENT"
nombre: "Comentar un commit"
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
  - "Comentar un commit"
---

# Comentar un commit

Tool `GITHUB_CREATE_A_COMMIT_COMMENT` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_COMMIT_COMMENT`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Para comentar una línea hacen falta `path` y `position` (posición en el diff), no el número de línea; sin ellos el comentario va al commit completo.

Añade un comentario a un commit o a una línea concreta de su diff.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_COMMIT_COMMENT
label: Comentar un commit
description: Añade un comentario a un commit o a una línea concreta de su diff.
submit: Comentar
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
  - key: commit_sha
    label: "SHA del commit"
    required: true
    default: "72b41822008e4268c6d2f79254556fc4ba02c81e"
  - key: body
    label: "Comentario"
    type: textarea
    required: true
  - key: path
    label: "Ruta"
  - key: position
    label: "Posición en el diff"
    type: number
```

> [!warning] Escritura
> Publica un comentario visible y notifica a los participantes del commit. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

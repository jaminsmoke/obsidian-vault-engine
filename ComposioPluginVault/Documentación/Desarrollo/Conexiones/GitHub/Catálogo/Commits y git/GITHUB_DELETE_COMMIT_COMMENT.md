---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_COMMIT_COMMENT"
nombre: "Borrar un comentario de commit"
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
  - "Borrar un comentario de commit"
---

# Borrar un comentario de commit

Tool `GITHUB_DELETE_COMMIT_COMMENT` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_COMMIT_COMMENT`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no borra el commit, solo el comentario; el texto desaparece del historial.

Elimina un comentario de commit del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_COMMIT_COMMENT
label: Borrar un comentario de commit
description: Elimina un comentario de commit del repositorio.
submit: Borrar comentario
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
  - key: comment_id
    label: "ID de comentario"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva: borra el comentario sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

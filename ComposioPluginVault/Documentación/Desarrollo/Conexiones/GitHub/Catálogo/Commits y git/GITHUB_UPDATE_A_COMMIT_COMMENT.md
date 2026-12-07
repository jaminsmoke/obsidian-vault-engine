---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_COMMIT_COMMENT"
nombre: "Editar un comentario de commit"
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
  - "Editar un comentario de commit"
---

# Editar un comentario de commit

Tool `GITHUB_UPDATE_A_COMMIT_COMMENT` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_COMMIT_COMMENT`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Cambia solo el texto; el comentario conserva su posición en el diff y su historial de edición.

Cambia el cuerpo de un comentario de commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_COMMIT_COMMENT
label: Editar un comentario de commit
description: Cambia el cuerpo de un comentario de commit.
submit: Guardar comentario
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
  - key: body
    label: "Cuerpo"
    type: textarea
    required: true
```

> [!warning] Escritura
> Reescribe un comentario ya publicado y visible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

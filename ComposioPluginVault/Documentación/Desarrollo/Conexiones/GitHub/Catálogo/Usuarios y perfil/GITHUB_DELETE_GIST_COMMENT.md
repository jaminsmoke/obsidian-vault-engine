---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_GIST_COMMENT"
nombre: "Borrar un comentario de gist"
familia: "Usuarios y perfil"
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
  - "Borrar un comentario de gist"
---

# Borrar un comentario de gist

Tool `GITHUB_DELETE_GIST_COMMENT` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_GIST_COMMENT`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no borra el gist, solo el comentario.

Elimina un comentario concreto de un gist.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_GIST_COMMENT
label: Borrar un comentario de gist
description: Elimina un comentario concreto de un gist.
submit: Borrar comentario
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
  - key: comment_id
    label: "ID de comentario"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva: el comentario desaparece sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

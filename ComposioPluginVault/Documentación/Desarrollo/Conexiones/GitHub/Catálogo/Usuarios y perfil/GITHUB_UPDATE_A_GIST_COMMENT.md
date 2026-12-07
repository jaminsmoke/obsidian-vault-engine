---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_GIST_COMMENT"
nombre: "Editar un comentario de gist"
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
  - "Editar un comentario de gist"
---

# Editar un comentario de gist

Tool `GITHUB_UPDATE_A_GIST_COMMENT` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_GIST_COMMENT`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo cambia el texto; el comentario conserva su posición y su historial de edición.

Cambia el cuerpo de un comentario de gist.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_GIST_COMMENT
label: Editar un comentario de gist
description: Cambia el cuerpo de un comentario de gist.
submit: Guardar comentario
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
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
> Reescribe un comentario ya publicado. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

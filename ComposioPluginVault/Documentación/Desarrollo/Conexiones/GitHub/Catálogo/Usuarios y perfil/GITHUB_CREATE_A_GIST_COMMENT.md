---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_GIST_COMMENT"
nombre: "Comentar un gist"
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
  - "Comentar un gist"
---

# Comentar un gist

Tool `GITHUB_CREATE_A_GIST_COMMENT` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_GIST_COMMENT`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El comentario queda visible para quien pueda ver el gist; `gist_id` es el id alfanumérico.

Añade un comentario a un gist existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_GIST_COMMENT
label: Comentar un gist
description: Añade un comentario a un gist existente.
submit: Comentar
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
  - key: body
    label: "Comentario"
    type: textarea
    required: true
```

> [!warning] Escritura
> Publica un comentario visible y notifica al autor del gist. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

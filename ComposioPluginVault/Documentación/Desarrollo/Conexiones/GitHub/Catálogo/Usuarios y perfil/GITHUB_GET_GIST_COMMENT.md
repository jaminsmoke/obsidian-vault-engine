---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GIST_COMMENT"
nombre: "Ver un comentario de un gist"
familia: "Usuarios y perfil"
tipo: "lectura"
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
  - "Ver un comentario de un gist"
---

# Ver un comentario de un gist

Tool `GITHUB_GET_GIST_COMMENT` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GIST_COMMENT`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El gist tiene que tener comentarios. Con `comment_id` inventado la API responde 404.

Devuelve el comentario indicado de un gist.

> [!note] Respuesta verificada
> Con el gist `acf116bc…` y el comentario `6515866` devuelve `body: "Comentario de prueba"`, `author_association: "OWNER"` y las URLs del comentario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_GIST_COMMENT
label: Ver un comentario de un gist
description: Devuelve el comentario indicado de un gist.
submit: Ver comentario
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
    default: ""
  - key: comment_id
    label: "ID del comentario"
    type: number
    required: true
    default: 6515866

```

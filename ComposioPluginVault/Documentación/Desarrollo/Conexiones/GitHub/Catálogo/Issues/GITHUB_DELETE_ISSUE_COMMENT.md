---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ISSUE_COMMENT"
nombre: "Delete an issue comment"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - button
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Borrar comentario"
---

# Borrar un comentario

Tool `GITHUB_DELETE_ISSUE_COMMENT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ISSUE_COMMENT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `button`, `actions`, `value`
- **Recomendado**: `form` con el `comment_id` y confirmación
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El `comment_id` debe existir; el id del comentario creado se puede capturar con `idPath: id`.

Borra un comentario de issue por su id. Es irreversible.

## Borrar el comentario creado

La creación guarda el `id` del comentario con `idPath`, y el botón de borrado lo reutiliza. Es la forma controlada de probar escritura: se crea y se elimina en la misma sesión.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE_COMMENT
label: Crear comentario de prueba
confirm: true
result: notice
successMessage: Comentario creado.
id: comentarioId
idPath: id
args:
  owner: jaminsmoke
  repo: Freemings
  issue_number: 1
  body: "[prueba] Comentario temporal desde Obsidian."
```

```composio
type: button
tool: GITHUB_DELETE_ISSUE_COMMENT
label: Borrar el comentario de prueba
confirm: true
variant: danger
result: notice
successMessage: Comentario eliminado.
args:
  owner: jaminsmoke
  repo: Freemings
  comment_id: "{{value:comentarioId}}"
```

El comentario base se crea desde [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]].

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_DELETE_ISSUE_COMMENT
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: Freemings
  required: true
- key: comment_id
  label: ID del comentario
  type: number
  default: 1
  required: true
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. El comentario borrado no se puede recuperar. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REACTIONS_FOR_A_COMMIT_COMMENT"
nombre: "Listar las reacciones de un comentario de commit"
familia: "Actions y workflows"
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
  - "Listar las reacciones de un comentario de commit"
---

# Listar las reacciones de un comentario de commit

Tool `GITHUB_LIST_REACTIONS_FOR_A_COMMIT_COMMENT` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REACTIONS_FOR_A_COMMIT_COMMENT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El comentario tiene que existir y tener reacciones; sin reacciones la lista vuelve vacía y con un id inexistente responde 404.

Lista las reacciones que tiene un comentario de commit.

> [!note] Respuesta verificada
> Con el comentario `213828426` del repositorio de prueba devuelve `reactions` con `content: "heart"` y el usuario que reaccionó.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_REACTIONS_FOR_A_COMMIT_COMMENT
label: Listar las reacciones de un comentario de commit
description: Lista las reacciones que tiene un comentario de commit.
submit: Listar reacciones
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: comment_id
    label: "ID del comentario"
    type: number
    required: true
    default: 213828426

```

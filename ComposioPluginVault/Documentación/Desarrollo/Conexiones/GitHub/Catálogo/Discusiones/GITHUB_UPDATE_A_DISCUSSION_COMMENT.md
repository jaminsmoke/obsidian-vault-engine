---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_DISCUSSION_COMMENT"
nombre: "Editar un comentario de discusión"
familia: "Discusiones"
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
  - "Editar un comentario de discusión"
---

# Editar un comentario de discusión

Tool `GITHUB_UPDATE_A_DISCUSSION_COMMENT` · escritura · Discusiones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_DISCUSSION_COMMENT`
- **Familia**: Discusiones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y el endpoint de discusiones de equipo que usa la tool está retirado, así que la llamada acabaría en 404 como las lecturas. Se documenta el contrato para que la ficha no quede vacía, pero la tool no puede funcionar en GitHub.

Reescribe el cuerpo de un comentario de una discusión de equipo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_DISCUSSION_COMMENT
label: Editar un comentario de discusión
description: Reescribe el cuerpo de un comentario de una discusión de equipo.
submit: Guardar comentario
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: team_slug
    label: "Equipo"
    required: true
    default: "core"
  - key: discussion_number
    label: "Número de discusión"
    type: number
    required: true
    default: 1
  - key: comment_number
    label: "Número de comentario"
    type: number
    required: true
    default: 1
  - key: body
    label: "Comentario"
    type: textarea
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

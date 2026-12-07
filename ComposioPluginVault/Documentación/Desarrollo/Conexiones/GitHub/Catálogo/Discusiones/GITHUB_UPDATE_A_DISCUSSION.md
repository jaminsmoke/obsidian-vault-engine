---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_DISCUSSION"
nombre: "Editar una discusión de equipo"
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
  - "Editar una discusión de equipo"
---

# Editar una discusión de equipo

Tool `GITHUB_UPDATE_A_DISCUSSION` · escritura · Discusiones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_DISCUSSION`
- **Familia**: Discusiones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y el endpoint de discusiones de equipo que usa la tool está retirado, así que la llamada acabaría en 404 como las lecturas. Se documenta el contrato para que la ficha no quede vacía, pero la tool no puede funcionar en GitHub. `title` y `body` son opcionales: lo que se deje vacío no se envía.

Cambia el título o el cuerpo de una discusión de equipo existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_DISCUSSION
label: Editar una discusión de equipo
description: Cambia el título o el cuerpo de una discusión existente.
submit: Guardar cambios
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
  - key: title
    label: "Título nuevo"
  - key: body
    label: "Cuerpo nuevo"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

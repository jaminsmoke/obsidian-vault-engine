---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_USER_STATUS"
nombre: "Cambiar tu estado de usuario"
familia: "Checks y estado"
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
  - "Cambiar tu estado de usuario"
---

# Cambiar tu estado de usuario

Tool `GITHUB_UPDATE_USER_STATUS` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_USER_STATUS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Es una mutación de GraphQL: `expiresAt` espera ISO 8601 y `organizationId` va en `args` si el estado es de una organización.

Fija el estado (emoji y mensaje) de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_USER_STATUS
label: Cambiar tu estado de usuario
description: Fija el estado (emoji y mensaje) de la cuenta autenticada.
submit: Ejecutar
result: notice
fields:
  - key: emoji
    label: "Emoji"
    type: select
    default: ":computer:"
    options:
      - ":house:"
      - ":computer:"
      - ":beach:"
      - ":palm_tree:"
      - ":coffee:"
      - ":focus:"
      - ":bug:"
      - ":rocket:"
  - key: message
    label: "Mensaje"
    placeholder: "Trabajando en el catalogo"
  - key: expiresAt
    label: "Caduca"
    type: date
  - key: limitedAvailability
    label: "Solo disponibilidad limitada"
    type: checkbox
    default: false
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

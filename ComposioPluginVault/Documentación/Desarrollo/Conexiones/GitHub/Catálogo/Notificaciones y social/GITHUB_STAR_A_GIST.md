---
tags:
  - composio
  - github-tool
slug: "GITHUB_STAR_A_GIST"
nombre: "Marcar un gist con estrella"
familia: "Notificaciones y social"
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
  - "Marcar un gist con estrella"
---

# Marcar un gist con estrella

Tool `GITHUB_STAR_A_GIST` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_STAR_A_GIST`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y devuelve 204 aunque ya tuviera estrella; aparece en la lista de gists destacados de la cuenta.

Añade un gist a los destacados de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_STAR_A_GIST
label: Marcar un gist con estrella
description: Añade un gist a los destacados de la cuenta autenticada.
submit: Dar estrella
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
```

> [!warning] Escritura
> Hace pública tu preferencia por ese gist en tu perfil. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

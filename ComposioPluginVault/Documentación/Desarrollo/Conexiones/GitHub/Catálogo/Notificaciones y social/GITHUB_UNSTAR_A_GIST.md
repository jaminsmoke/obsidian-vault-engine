---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNSTAR_A_GIST"
nombre: "Quitar la estrella de un gist"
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
  - "Quitar la estrella de un gist"
---

# Quitar la estrella de un gist

Tool `GITHUB_UNSTAR_A_GIST` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNSTAR_A_GIST`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no falla si el gist no estaba destacado.

Quita un gist de los destacados de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UNSTAR_A_GIST
label: Quitar la estrella de un gist
description: Quita un gist de los destacados de la cuenta autenticada.
submit: Quitar estrella
result: notice
fields:
  - key: gist_id
    label: "ID del gist"
    required: true
```

> [!warning] Escritura
> Retira el gist de tus destacados; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

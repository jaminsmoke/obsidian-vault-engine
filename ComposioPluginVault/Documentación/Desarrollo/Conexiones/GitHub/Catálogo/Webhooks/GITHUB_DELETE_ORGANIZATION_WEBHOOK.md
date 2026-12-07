---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ORGANIZATION_WEBHOOK"
nombre: "Borrar un webhook de organización"
familia: "Webhooks"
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
  - "Borrar un webhook de organización"
---

# Borrar un webhook de organización

Tool `GITHUB_DELETE_ORGANIZATION_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que la llamada daría 403. El borrado es inmediato y no se puede deshacer.

Elimina un webhook concreto de una organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ORGANIZATION_WEBHOOK
label: Borrar un webhook de organización
description: Elimina un webhook concreto de una organización.
submit: Borrar webhook
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: hook_id
    label: "ID del webhook"
    type: number
    required: true
```

> [!danger] Escritura
> Destructiva: corta las entregas de toda la organización hacia ese destino. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

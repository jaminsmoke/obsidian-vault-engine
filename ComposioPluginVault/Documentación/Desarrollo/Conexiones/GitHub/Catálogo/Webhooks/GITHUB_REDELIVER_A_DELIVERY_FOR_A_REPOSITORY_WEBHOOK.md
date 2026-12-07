---
tags:
  - composio
  - github-tool
slug: "GITHUB_REDELIVER_A_DELIVERY_FOR_A_REPOSITORY_WEBHOOK"
nombre: "Reentregar una entrega de un webhook de repositorio"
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
  - "Reentregar una entrega de un webhook de repositorio"
---

# Reentregar una entrega de un webhook de repositorio

Tool `GITHUB_REDELIVER_A_DELIVERY_FOR_A_REPOSITORY_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REDELIVER_A_DELIVERY_FOR_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `delivery_id` es el GUID que aparece en la lista de entregas del webhook, no el `hook_id`. Reenviar varias veces puede duplicar efectos en el destino si no es idempotente.

Reenvía una entrega concreta que falló en un webhook de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REDELIVER_A_DELIVERY_FOR_A_REPOSITORY_WEBHOOK
label: Reentregar una entrega de un webhook de repositorio
description: Reenvía una entrega concreta que falló en un webhook de repositorio.
submit: Reentregar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: hook_id
    label: "ID del webhook"
    type: number
    required: true
    default: 719668938
  - key: delivery_id
    label: "ID de entrega"
    required: true
```

> [!warning] Escritura
> Reenvía un evento ya ocurrido: el destino puede procesarlo dos veces. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

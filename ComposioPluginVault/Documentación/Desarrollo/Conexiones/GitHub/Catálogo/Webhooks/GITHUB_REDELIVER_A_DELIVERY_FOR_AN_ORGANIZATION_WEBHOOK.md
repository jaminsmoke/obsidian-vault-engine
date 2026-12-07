---
tags:
  - composio
  - github-tool
slug: "GITHUB_REDELIVER_A_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK"
nombre: "Reentregar una entrega de un webhook de organización"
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
  - "Reentregar una entrega de un webhook de organización"
---

# Reentregar una entrega de un webhook de organización

Tool `GITHUB_REDELIVER_A_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REDELIVER_A_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. `delivery_id` es el GUID de la entrega, no el id del webhook; un reenvío repetido puede duplicar efectos.

Reenvía una entrega concreta que falló en un webhook de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REDELIVER_A_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK
label: Reentregar una entrega de un webhook de organización
description: Reenvía una entrega concreta que falló en un webhook de organización.
submit: Reentregar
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
  - key: delivery_id
    label: "ID de entrega"
    required: true
```

> [!warning] Escritura
> Reenvía un evento de la organización a un destino externo, con riesgo de duplicarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

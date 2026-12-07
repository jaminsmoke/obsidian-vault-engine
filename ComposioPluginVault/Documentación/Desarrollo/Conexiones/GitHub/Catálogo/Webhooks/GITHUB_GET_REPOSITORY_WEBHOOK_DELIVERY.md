---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY"
nombre: "Ver una entrega de webhook"
familia: "Webhooks"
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
  - "Ver una entrega de webhook"
---

# Ver una entrega de webhook

Tool `GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El `delivery_id` es un número de 19 dígitos y **tiene que ir como texto**: si se envía como número, JavaScript pierde precisión y la API responde 404 con un id distinto al pedido.

Devuelve el detalle de una entrega concreta de un webhook del repositorio.

> [!note] Respuesta verificada
> Con el webhook `721918313` y la entrega `"3858296478860574720"` devuelve `event: "push"`, `delivered_at`, `duration` y las cabeceras de la petición.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_REPOSITORY_WEBHOOK_DELIVERY
label: Ver una entrega de webhook
description: Devuelve el detalle de una entrega concreta de un webhook del repositorio.
submit: Ver entrega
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
  - key: hook_id
    label: "ID del webhook"
    type: number
    required: true
    default: 721918313
  - key: delivery_id
    label: "ID de la entrega (texto)"
    required: true
    default: "3858296478860574720"

```

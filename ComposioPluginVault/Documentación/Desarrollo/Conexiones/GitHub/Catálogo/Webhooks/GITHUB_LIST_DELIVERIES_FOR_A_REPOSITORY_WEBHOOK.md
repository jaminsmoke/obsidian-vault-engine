---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK"
nombre: "Listar entregas de un webhook"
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
  - "Listar entregas de un webhook"
---

# Listar entregas de un webhook

Tool `GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Necesita el id real del webhook, no un número inventado; `status` filtra por éxito o fallo y `redelivery` por reenvíos.

Lista las entregas de un webhook de repositorio.

> [!note] Respuesta verificada
> Para el webhook 719668938 de `jaminsmoke/PersonalBar` devuelve `{ "details": [] }`: aún no ha recibido ninguna entrega.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_DELIVERIES_FOR_A_REPOSITORY_WEBHOOK
label: Listar entregas de un webhook
description: Lista las entregas de un webhook de repositorio.
submit: Listar entregas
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
    default: "719668938"
```

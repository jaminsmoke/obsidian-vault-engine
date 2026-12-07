---
tags:
  - composio
  - github-tool
slug: "GITHUB_PING_AN_ORGANIZATION_WEBHOOK"
nombre: "Hacer ping a un webhook de organización"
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
  - "Hacer ping a un webhook de organización"
---

# Hacer ping a un webhook de organización

Tool `GITHUB_PING_AN_ORGANIZATION_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PING_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Un 204 solo confirma que el evento se encoló, no que llegara al destino.

Envía un evento de prueba a un webhook de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PING_AN_ORGANIZATION_WEBHOOK
label: Hacer ping a un webhook de organización
description: Envía un evento de prueba a un webhook de organización.
submit: Enviar ping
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

> [!warning] Escritura
> Envía un ping real desde la organización hacia una URL externa. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

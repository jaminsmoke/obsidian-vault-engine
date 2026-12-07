---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_A_THREAD_SUBSCRIPTION"
nombre: "Silenciar o reactivar un hilo"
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
  - "Silenciar o reactivar un hilo"
---

# Silenciar o reactivar un hilo

Tool `GITHUB_SET_A_THREAD_SUBSCRIPTION` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_A_THREAD_SUBSCRIPTION`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `ignored: true` silencia el hilo; con `false` vuelve a la suscripción normal. El `thread_id` debe existir.

Silencia o reactiva las notificaciones de un hilo concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_A_THREAD_SUBSCRIPTION
label: Silenciar o reactivar un hilo
description: Silencia o reactiva las notificaciones de un hilo concreto.
submit: Guardar hilo
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    type: number
    required: true
  - key: ignored
    label: "Silenciar"
    type: checkbox
    required: true
    default: "true"
```

> [!warning] Escritura
> Cambia el estado del hilo en la bandeja; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

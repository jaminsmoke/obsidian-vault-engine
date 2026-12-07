---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_THREAD_SUBSCRIPTION"
nombre: "Silenciar un hilo"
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
  - "Silenciar un hilo"
---

# Silenciar un hilo

Tool `GITHUB_DELETE_A_THREAD_SUBSCRIPTION` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_THREAD_SUBSCRIPTION`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Silencia el hilo, pero las menciones directas y los comentarios pueden seguir generando notificaciones. `thread_id` es el id de la notificación.

Elimina la suscripción a un hilo de notificaciones concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_THREAD_SUBSCRIPTION
label: Silenciar un hilo
description: Elimina la suscripción a un hilo de notificaciones concreto.
submit: Silenciar hilo
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    type: number
    required: true
```

> [!warning] Escritura
> Silencia un hilo; las menciones directas pueden seguir llegando. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

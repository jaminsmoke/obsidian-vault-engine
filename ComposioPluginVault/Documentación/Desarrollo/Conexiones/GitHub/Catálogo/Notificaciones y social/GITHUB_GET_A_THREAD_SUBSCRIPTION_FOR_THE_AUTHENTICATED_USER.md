---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_THREAD_SUBSCRIPTION_FOR_THE_AUTHENTICATED_USER"
nombre: "Get a thread subscription for the authenticated user"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Suscripción a hilo"
---

# Suscripción a hilo

Tool `GITHUB_GET_A_THREAD_SUBSCRIPTION_FOR_THE_AUTHENTICATED_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_THREAD_SUBSCRIPTION_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con estado, motivo y fecha
- **Limitaciones**: `thread_id` es obligatorio y se obtiene de `notifications[].id`. Devuelve 404 si el hilo no existe o no tienes acceso.

> [!note] Respuesta verificada
> thread_id es obligatorio y se obtiene de notifications[].id.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Suscripción del hilo

```composio
type: fields
tool: GITHUB_GET_A_THREAD_SUBSCRIPTION_FOR_THE_AUTHENTICATED_USER
label: Suscripción del hilo
refresh: manual
props:
  - path: subscribed
    label: Suscrito
    format: boolean
  - path: ignored
    label: Ignorado
    format: boolean
  - path: reason
    label: Motivo
  - path: created_at
    label: Desde
    format: date
args:
  thread_id: 27864427787
```

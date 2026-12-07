---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_SUBSCRIPTION"
nombre: "Get a repository subscription"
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
  - "Suscripción a repositorio"
---

# Suscripción a repositorio

Tool `GITHUB_GET_A_REPOSITORY_SUBSCRIPTION` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_SUBSCRIPTION`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con estado, motivo y fecha
- **Limitaciones**: `owner` y `repo` son obligatorios. Devuelve 404 si el usuario no está suscrito o no tiene acceso al repositorio; usa un repositorio que estés observando.

> [!note] Respuesta verificada
> owner y repo son obligatorios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Suscripción

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY_SUBSCRIPTION
label: Suscripción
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
  owner: jaminsmoke
  repo: GhostPrompt
```

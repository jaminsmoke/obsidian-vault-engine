---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_SUBSCRIPTION"
nombre: "Cambiar una suscripción por node ID"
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
  - "Cambiar una suscripción por node ID"
---

# Cambiar una suscripción por node ID

Tool `GITHUB_UPDATE_SUBSCRIPTION` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_SUBSCRIPTION`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL: `subscribableId` es el node ID del issue, PR o discusión, no su número. `state` solo admite `SUBSCRIBED`, `UNSUBSCRIBED` o `IGNORED`.

Cambia el estado de suscripción de un issue, pull request o discusión.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_SUBSCRIPTION
label: Cambiar una suscripción por node ID
description: Cambia el estado de suscripción de un issue, pull request o discusión.
submit: Guardar estado
result: notice
fields:
  - key: subscribableId
    label: "Node ID del elemento"
    required: true
  - key: state
    label: "Estado"
    type: select
    options:
      - SUBSCRIBED
      - UNSUBSCRIBED
      - IGNORED
    required: true
    default: "SUBSCRIBED"
```

> [!warning] Escritura
> Cambia si recibes notificaciones de ese hilo; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

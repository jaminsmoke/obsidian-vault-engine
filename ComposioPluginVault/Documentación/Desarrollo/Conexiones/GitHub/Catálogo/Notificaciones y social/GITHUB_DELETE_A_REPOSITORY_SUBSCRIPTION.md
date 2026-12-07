---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY_SUBSCRIPTION"
nombre: "Dejar de seguir un repositorio"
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
  - "Dejar de seguir un repositorio"
---

# Dejar de seguir un repositorio

Tool `GITHUB_DELETE_A_REPOSITORY_SUBSCRIPTION` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY_SUBSCRIPTION`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y equivale a «unwatch»: dejas de recibir notificaciones del repositorio salvo menciones y participaciones directas.

Elimina la suscripción de la cuenta autenticada a un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY_SUBSCRIPTION
label: Dejar de seguir un repositorio
description: Elimina la suscripción de la cuenta autenticada a un repositorio.
submit: Cancelar suscripción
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
```

> [!warning] Escritura
> Silencia el repositorio en la bandeja; es reversible volviendo a suscribirse. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

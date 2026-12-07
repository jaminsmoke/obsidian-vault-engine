---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_A_REPOSITORY_SUBSCRIPTION"
nombre: "Suscribirse a un repositorio"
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
  - "Suscribirse a un repositorio"
---

# Suscribirse a un repositorio

Tool `GITHUB_SET_A_REPOSITORY_SUBSCRIPTION` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_A_REPOSITORY_SUBSCRIPTION`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `subscribed: true` recibe todas las notificaciones; `ignored: true` las silencia por completo. Si no se envía ninguno, GitHub deja la suscripción por defecto.

Define si la cuenta sigue o ignora un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_A_REPOSITORY_SUBSCRIPTION
label: Suscribirse a un repositorio
description: Define si la cuenta sigue o ignora un repositorio.
submit: Guardar suscripción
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
  - key: subscribed
    label: "Suscrito"
    type: checkbox
    default: "true"
  - key: ignored
    label: "Ignorar"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Cambia el volumen de notificaciones del repositorio, de todas a ninguna. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

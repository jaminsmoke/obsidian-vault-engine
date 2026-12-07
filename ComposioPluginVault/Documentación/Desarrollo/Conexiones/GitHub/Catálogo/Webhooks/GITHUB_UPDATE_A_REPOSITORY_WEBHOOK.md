---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_REPOSITORY_WEBHOOK"
nombre: "Actualizar un webhook de repositorio"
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
  - "Actualizar un webhook de repositorio"
---

# Actualizar un webhook de repositorio

Tool `GITHUB_UPDATE_A_REPOSITORY_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Si omites `active`, la API **activa** el webhook. `PersonalBar` tiene el webhook real 719668938: no lo uses como conejillo de indias. `events`, `add_events` y `remove_events` van en `args` porque son listas.

Cambia la URL, el secreto, los eventos o el estado de un webhook de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_REPOSITORY_WEBHOOK
label: Actualizar un webhook de repositorio
description: Cambia la URL, el secreto, los eventos o el estado de un webhook de repositorio.
submit: Actualizar webhook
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
  - key: config__url
    label: "URL de destino"
  - key: name
    label: "Nombre"
args:
  active: true
```

> [!warning] Escritura
> Puede redirigir los eventos a otra URL o reactivar un webhook desactivado. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY_WEBHOOK"
nombre: "Borrar un webhook de repositorio"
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
  - "Borrar un webhook de repositorio"
---

# Borrar un webhook de repositorio

Tool `GITHUB_DELETE_A_REPOSITORY_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `PersonalBar` tiene el webhook real 719668938: bórralo solo si es tu intención. El borrado es idempotente e inmediato, y las entregas en curso se pierden.

Elimina un webhook concreto de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY_WEBHOOK
label: Borrar un webhook de repositorio
description: Elimina un webhook concreto de un repositorio.
submit: Borrar webhook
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
```

> [!danger] Escritura
> Destructiva: el webhook desaparece y el destino deja de recibir eventos sin aviso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_AN_ORGANIZATION_WEBHOOK"
nombre: "Actualizar un webhook de organización"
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
  - "Actualizar un webhook de organización"
---

# Actualizar un webhook de organización

Tool `GITHUB_UPDATE_AN_ORGANIZATION_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Igual que su pareja de repositorio, omitir `active` deja el webhook activo. `events` va en `args` y el secreto no se pone en el formulario.

Cambia la URL, el secreto, los eventos o el estado de un webhook de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_AN_ORGANIZATION_WEBHOOK
label: Actualizar un webhook de organización
description: Cambia la URL, el secreto, los eventos o el estado de un webhook de organización.
submit: Actualizar webhook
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
  - key: config__url
    label: "URL de destino"
  - key: name
    label: "Nombre"
args:
  active: true
```

> [!warning] Escritura
> Afecta a las entregas de toda la organización y puede reactivar un webhook apagado. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

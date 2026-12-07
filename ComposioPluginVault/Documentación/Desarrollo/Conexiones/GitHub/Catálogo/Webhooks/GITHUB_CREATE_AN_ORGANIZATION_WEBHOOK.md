---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_ORGANIZATION_WEBHOOK"
nombre: "Crear un webhook de organización"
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
  - "Crear un webhook de organización"
---

# Crear un webhook de organización

Tool `GITHUB_CREATE_AN_ORGANIZATION_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_ORGANIZATION_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el token no tiene `admin:org`, así que la llamada acabaría en 403 como las lecturas de organización. `events` y `active` van en `args`; el secreto (`config__secret`) nunca se pone en el formulario.

Crea un webhook en una organización para enviar eventos a una URL.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_AN_ORGANIZATION_WEBHOOK
label: Crear un webhook de organización
description: Crea un webhook en una organización para enviar eventos a una URL.
submit: Crear webhook
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: config__url
    label: "URL de destino"
    required: true
  - key: name
    label: "Nombre"
    default: "web"
args:
  events:
    - push
  active: true
```

> [!warning] Escritura
> Alcanza a toda la organización: cada evento de sus repositorios se envía a la URL indicada. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

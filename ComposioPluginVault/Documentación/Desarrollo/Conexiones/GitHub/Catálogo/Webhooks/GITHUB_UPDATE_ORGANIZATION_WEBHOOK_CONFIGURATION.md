---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_ORGANIZATION_WEBHOOK_CONFIGURATION"
nombre: "Cambiar la configuración de un webhook de organización"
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
  - "Cambiar la configuración de un webhook de organización"
---

# Cambiar la configuración de un webhook de organización

Tool `GITHUB_UPDATE_ORGANIZATION_WEBHOOK_CONFIGURATION` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_ORGANIZATION_WEBHOOK_CONFIGURATION`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Solo cambia la entrega, no los eventos ni el estado. El secreto no se pone en el formulario.

Actualiza URL, tipo de contenido, secreto y verificación SSL de un webhook de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_ORGANIZATION_WEBHOOK_CONFIGURATION
label: Cambiar la configuración de un webhook de organización
description: Actualiza URL, tipo de contenido, secreto y verificación SSL de un webhook de organización.
submit: Guardar configuración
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
  - key: url
    label: "URL de destino"
  - key: content_type
    label: "Tipo de contenido"
    type: select
    options:
      - json
      - form
    default: "json"
  - key: insecure_ssl
    label: "SSL inseguro"
    type: select
    options:
      - 0
      - 1
    default: "0"
```

> [!warning] Escritura
> Afecta a todas las entregas de la organización y puede desactivar la verificación SSL. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

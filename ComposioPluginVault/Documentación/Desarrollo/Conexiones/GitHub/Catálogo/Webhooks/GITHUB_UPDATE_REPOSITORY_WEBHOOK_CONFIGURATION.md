---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_REPOSITORY_WEBHOOK_CONFIGURATION"
nombre: "Cambiar la configuración de un webhook de repositorio"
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
  - "Cambiar la configuración de un webhook de repositorio"
---

# Cambiar la configuración de un webhook de repositorio

Tool `GITHUB_UPDATE_REPOSITORY_WEBHOOK_CONFIGURATION` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_REPOSITORY_WEBHOOK_CONFIGURATION`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo toca la configuración de entrega, no los eventos ni el estado. `content_type` acepta `json` o `form`; `insecure_ssl` acepta `0` (verificar) o `1` (no verificar). El secreto no se pone en el formulario.

Actualiza URL, tipo de contenido, secreto y verificación SSL de un webhook de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_REPOSITORY_WEBHOOK_CONFIGURATION
label: Cambiar la configuración de un webhook de repositorio
description: Actualiza URL, tipo de contenido, secreto y verificación SSL de un webhook de repositorio.
submit: Guardar configuración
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
> Cambiar la URL o el tipo de contenido rompe las entregas si el destino no lo espera; desactivar la verificación SSL expone el payload. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

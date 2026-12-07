---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_CREATE_RESOURCE_FOR_USER"
nombre: "Añadir recurso a un Space propio"
familia: "Copilot"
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
  - "Añadir recurso a un Space propio"
---

# Añadir recurso a un Space propio

Tool `GITHUB_COPILOT_SPACES_CREATE_RESOURCE_FOR_USER` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_CREATE_RESOURCE_FOR_USER`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. `metadata` va en `args`.

Adjunta un recurso a un Copilot Space de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_CREATE_RESOURCE_FOR_USER
label: Añadir recurso a un Space propio
description: Adjunta un recurso a un Copilot Space de la cuenta.
submit: Ejecutar
result: notice
fields:
  - key: username
    label: "Cuenta"
    required: true
    default: jaminsmoke
  - key: space_number
    label: "Número del Space"
    required: true
    default: 1
  - key: resource_type
    label: "Tipo de recurso"
    type: select
    default: repository
    options:
      - "repository"
      - "github_file"
      - "free_text"
      - "github_issue"
      - "github_pull_request"
args:
  metadata: {}
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.

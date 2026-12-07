---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_DELETE_RESOURCE_FOR_ORG"
nombre: "Quitar recurso de un Space de la organización"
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
  - "Quitar recurso de un Space de la organización"
---

# Quitar recurso de un Space de la organización

Tool `GITHUB_COPILOT_SPACES_DELETE_RESOURCE_FOR_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_DELETE_RESOURCE_FOR_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó.

Elimina un recurso concreto de un Space.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_DELETE_RESOURCE_FOR_ORG
label: Quitar recurso de un Space de la organización
description: Elimina un recurso concreto de un Space.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: space_number
    label: "Número del Space"
    required: true
    default: 1
  - key: space_resource_id
    label: "Id del recurso"
    required: true
    placeholder: "Id devuelto al crear el recurso"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El recurso desaparece del Space.

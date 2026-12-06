---
tags:
  - composio
  - github-tool
slug: "GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW"
nombre: "Mark pull request ready for review"
familia: "Pull requests"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "PR listo para review"
---

# PR listo para review

Tool `GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con el Node ID del PR
- **Limitaciones**: Escritura: permiso global y confirmación. Necesita el **Node ID global** (`PR_...`), no el número del PR. El PR de ejemplo ya no está en borrador; usa un PR en borrador real.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW
label: Marcar PR listo
submit: Marcar listo
description: "Marca un PR en borrador como listo para review."
result: notice
successMessage: PR marcado como listo.
fields:
- key: pull_request_id
  label: Node ID del PR
  placeholder: PR_kwDO...
  required: true
- key: client_mutation_id
  label: ID de mutación
  placeholder: Opcional, para idempotencia
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool.

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Marcar listo
  tool: GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW
  result: notice
  args:
    pull_request_id: PR_kwDOTH5m0s8AAAABMr82mQ
  confirm: true
```

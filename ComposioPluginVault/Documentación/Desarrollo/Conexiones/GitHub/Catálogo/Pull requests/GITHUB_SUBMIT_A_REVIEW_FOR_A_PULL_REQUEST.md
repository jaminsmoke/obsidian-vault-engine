---
tags:
  - composio
  - github-tool
slug: "GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST"
nombre: "Submit a review for a pull request"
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
  - "Enviar review"
---

# Enviar review

Tool `GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Limitaciones**: Escritura: permiso global y confirmación. Necesita el `review_id` de una review pendiente; no se puede inventar. `event` es obligatorio y un valor inválido deja la review en `PENDING`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST
label: Enviar review
submit: Enviar review
description: "Envía una review pendiente de SiberIA-Solutions/WebLandingPage."
result: notice
successMessage: Review enviada.
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
  required: true
- key: review_id
  label: ID de review pendiente
  type: number
  required: true
- key: event
  label: Acción
  type: select
  default: COMMENT
  required: true
  options:
  - APPROVE
  - REQUEST_CHANGES
  - COMMENT
- key: body
  label: Cuerpo
  type: textarea
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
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
- label: Enviar review
  tool: GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST
  result: notice
  args:
    owner: SiberIA-Solutions
    repo: WebLandingPage
    pull_number: 2
    review_id: 123456
    event: COMMENT
    body: Review desde el catálogo.
  confirm: true
```

`review_id: 123456` es solo ilustrativo; usa una review pendiente real.

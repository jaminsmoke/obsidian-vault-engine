---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REVIEW_FOR_A_PULL_REQUEST"
nombre: "Get a review for a pull request"
familia: "Pull requests"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Detalle de una review"
---

# Detalle de una review

Tool `GITHUB_GET_A_REVIEW_FOR_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REVIEW_FOR_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con estado, autor, fecha y enlace
- **Limitaciones**: Solo lee. Necesita el `review_id`, que se obtiene con `GITHUB_LIST_REVIEWS_FOR_A_PULL_REQUEST`. El cuerpo completo puede ser muy largo; el ejemplo enlaza a la review.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_REVIEW_FOR_A_PULL_REQUEST
label: Review 6207001692
refresh: manual
props:
  - path: id
    label: ID
    format: number
  - path: state
    label: Estado
    format: badge
    map:
      APPROVED: green
      CHANGES_REQUESTED: red
      COMMENTED: yellow
      PENDING: blue
  - path: user.login
    label: Autor
  - path: submitted_at
    label: Enviada
    format: date
  - path: html_url
    label: Enlace
    format: link
args:
  owner: microsoft
  repo: vscode
  pull_number: 352206
  review_id: 6207001692
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_REVIEW_FOR_A_PULL_REQUEST
label: Detalle de una review
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 352206
  required: true
- key: review_id
  label: ID de la review
  type: number
  default: 6207001692
  required: true
args:
  owner: microsoft
  repo: vscode
```

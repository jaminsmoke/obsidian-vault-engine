---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST"
nombre: "Create a review for a pull request"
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
  - "Crear review"
---

# Crear review

Tool `GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con evento, cuerpo y PR
- **Limitaciones**: Escritura: permiso global y confirmación. Los comentarios inline (`comments`) no se exponen en el formulario; usa `body` para la review general. Si `event` es `REQUEST_CHANGES` o `COMMENT`, GitHub requiere un cuerpo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST
label: Crear review
submit: Crear review
description: "Crea una review en SiberIA-Solutions/WebLandingPage. El PR #2 es solo una referencia; usa uno abierto."
result: notice
successMessage: Review creada.
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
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
  placeholder: Revisión general
- key: commit_id
  label: Commit a revisar
  placeholder: SHA opcional; por defecto, el último commit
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
- label: Crear review
  tool: GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST
  result: notice
  args:
    owner: SiberIA-Solutions
    repo: WebLandingPage
    pull_number: 2
    event: COMMENT
    body: Revisión desde el catálogo.
  confirm: true
```

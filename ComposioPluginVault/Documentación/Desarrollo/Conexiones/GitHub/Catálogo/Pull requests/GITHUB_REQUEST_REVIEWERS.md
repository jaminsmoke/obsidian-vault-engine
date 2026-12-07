---
tags:
  - composio
  - github-tool
slug: "GITHUB_REQUEST_REVIEWERS"
nombre: "Pedir revisores"
familia: "Pull requests"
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
  - "Pedir revisores"
---

# Pedir revisores

Tool `GITHUB_REQUEST_REVIEWERS` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REQUEST_REVIEWERS`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `reviewers` y `team_reviewers` van en `args` porque son listas; si el PR es tuyo, GitHub no te deja pedirte revisión a ti mismo.

Solicita revisión a personas o equipos concretos en un pull request.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REQUEST_REVIEWERS
label: Pedir revisores
description: Solicita revisión a personas o equipos concretos en un pull request.
submit: Pedir revisión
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
  - key: pull_number
    label: "Número de PR"
    type: number
    required: true
    default: 1
args:
  reviewers:
    - jaminsmoke
```

> [!warning] Escritura
> Notifica a las personas o equipos elegidos y les asigna la revisión. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

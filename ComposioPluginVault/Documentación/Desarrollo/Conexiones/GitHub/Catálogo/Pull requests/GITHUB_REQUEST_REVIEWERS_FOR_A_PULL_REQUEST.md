---
tags:
  - composio
  - github-tool
slug: "GITHUB_REQUEST_REVIEWERS_FOR_A_PULL_REQUEST"
nombre: "Solicitar revisores en un PR"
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
  - "Solicitar revisores en un PR"
---

# Solicitar revisores en un PR

Tool `GITHUB_REQUEST_REVIEWERS_FOR_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REQUEST_REVIEWERS_FOR_A_PULL_REQUEST`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Variante GraphQL de la solicitud de revisión: `reviewers` y `team_reviewers` van en `args`; no admite pedirte revisión a ti mismo.

Solicita revisión a personas o equipos en un pull request concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REQUEST_REVIEWERS_FOR_A_PULL_REQUEST
label: Solicitar revisores en un PR
description: Solicita revisión a personas o equipos en un pull request concreto.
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
> Notifica al revisor y le asigna la revisión del PR. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

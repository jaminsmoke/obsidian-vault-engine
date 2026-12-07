---
tags:
  - composio
  - github-tool
slug: "GITHUB_INTERACTIONS_SET_PULL_REQUEST_BYPASS_LIST_FOR_REPO"
nombre: "Definir quién salta el límite de PRs"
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
  - "Definir quién salta el límite de PRs"
---

# Definir quién salta el límite de PRs

Tool `GITHUB_INTERACTIONS_SET_PULL_REQUEST_BYPASS_LIST_FOR_REPO` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_INTERACTIONS_SET_PULL_REQUEST_BYPASS_LIST_FOR_REPO`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `users` es una lista y va en `args`; los usuarios de la lista pueden abrir PRs aunque el repositorio tenga límite de interacción.

Define los usuarios que pueden saltarse el límite de pull requests del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_INTERACTIONS_SET_PULL_REQUEST_BYPASS_LIST_FOR_REPO
label: Definir quién salta el límite de PRs
description: Define los usuarios que pueden saltarse el límite de pull requests del repositorio.
submit: Guardar lista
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
args:
  users:
    - jaminsmoke
```

> [!warning] Escritura
> Concede una excepción a los límites de interacción del repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

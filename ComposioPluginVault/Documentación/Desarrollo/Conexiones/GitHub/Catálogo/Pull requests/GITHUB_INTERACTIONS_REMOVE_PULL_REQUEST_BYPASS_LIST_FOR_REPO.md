---
tags:
  - composio
  - github-tool
slug: "GITHUB_INTERACTIONS_REMOVE_PULL_REQUEST_BYPASS_LIST_FOR_REPO"
nombre: "Quitar la lista de excepciones de PRs"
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
  - "Quitar la lista de excepciones de PRs"
---

# Quitar la lista de excepciones de PRs

Tool `GITHUB_INTERACTIONS_REMOVE_PULL_REQUEST_BYPASS_LIST_FOR_REPO` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_INTERACTIONS_REMOVE_PULL_REQUEST_BYPASS_LIST_FOR_REPO`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `users` es obligatorio y va en `args`; quitar la excepción hace que esas cuentas vuelvan a estar sujetas al límite.

Elimina usuarios de la lista de excepciones al límite de pull requests.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_INTERACTIONS_REMOVE_PULL_REQUEST_BYPASS_LIST_FOR_REPO
label: Quitar la lista de excepciones de PRs
description: Elimina usuarios de la lista de excepciones al límite de pull requests.
submit: Quitar lista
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
> Retira una excepción y puede bloquear a esas cuentas si el límite está activo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

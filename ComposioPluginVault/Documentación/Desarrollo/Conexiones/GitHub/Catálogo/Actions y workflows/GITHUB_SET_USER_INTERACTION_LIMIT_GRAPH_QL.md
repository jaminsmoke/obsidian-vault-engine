---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_USER_INTERACTION_LIMIT_GRAPH_QL"
nombre: "Limitar la interacción de un usuario"
familia: "Actions y workflows"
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
  - "Limitar la interacción de un usuario"
---

# Limitar la interacción de un usuario

Tool `GITHUB_SET_USER_INTERACTION_LIMIT_GRAPH_QL` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_USER_INTERACTION_LIMIT_GRAPH_QL`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es GraphQL y usa el **node ID** del usuario, no el login; los valores van en mayúsculas (`EXISTING_USERS`).

Restringe la interacción de un usuario concreto por GraphQL.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_USER_INTERACTION_LIMIT_GRAPH_QL
label: Limitar la interacción de un usuario
description: Restringe la interacción de un usuario concreto por GraphQL.
submit: Aplicar límite
result: notice
fields:
  - key: userId
    label: "Node ID del usuario"
    required: true
  - key: limit
    label: "Límite"
    type: select
    options:
      - EXISTING_USERS
      - CONTRIBUTORS_ONLY
      - COLLABORATORS_ONLY
    required: true
    default: "EXISTING_USERS"
  - key: expiry
    label: "Caducidad"
    type: select
    options:
      - ONE_DAY
      - THREE_DAYS
      - ONE_WEEK
      - ONE_MONTH
      - SIX_MONTHS
    default: "ONE_WEEK"
```

> [!warning] Escritura
> Limita lo que ese usuario puede hacer en tus repositorios; conviene avisarle. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

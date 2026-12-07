---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_AN_ORGANIZATION"
nombre: "Limitar la interacción en una organización"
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
  - "Limitar la interacción en una organización"
---

# Limitar la interacción en una organización

Tool `GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_AN_ORGANIZATION` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_AN_ORGANIZATION`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `limit` decide quién puede comentar o abrir issues; `expiry` lo desactiva solo al vencer, sin necesidad de otra llamada.

Restringe temporalmente quién puede interactuar en los repositorios de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_AN_ORGANIZATION
label: Limitar la interacción en una organización
description: Restringe temporalmente quién puede interactuar en los repositorios de la organización.
submit: Aplicar límite
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: limit
    label: "Límite"
    type: select
    options:
      - existing_users
      - contributors_only
      - collaborators_only
    required: true
    default: "existing_users"
  - key: expiry
    label: "Caducidad"
    type: select
    options:
      - one_day
      - three_days
      - one_week
      - one_month
      - six_months
    default: "one_week"
```

> [!warning] Escritura
> Bloquea comentarios e issues de cuentas nuevas en toda la organización; útil durante una ola de spam. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

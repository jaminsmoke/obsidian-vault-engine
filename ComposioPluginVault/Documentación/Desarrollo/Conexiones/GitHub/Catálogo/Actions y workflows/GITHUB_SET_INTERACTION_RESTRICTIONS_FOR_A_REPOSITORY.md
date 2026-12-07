---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY"
nombre: "Limitar la interacción en un repositorio"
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
  - "Limitar la interacción en un repositorio"
---

# Limitar la interacción en un repositorio

Tool `GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El límite afecta a issues, PRs y comentarios del repositorio; `expiry` lo retira automáticamente al vencer.

Restringe temporalmente quién puede interactuar en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY
label: Limitar la interacción en un repositorio
description: Restringe temporalmente quién puede interactuar en un repositorio.
submit: Aplicar límite
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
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
    default: "one_day"
```

> [!warning] Escritura
> Las cuentas nuevas no podrán comentar ni abrir issues mientras dure. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

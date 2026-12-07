---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_YOUR_PUBLIC_REPOS"
nombre: "Limitar la interacción en tus repos públicos"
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
  - "Limitar la interacción en tus repos públicos"
---

# Limitar la interacción en tus repos públicos

Tool `GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_YOUR_PUBLIC_REPOS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_YOUR_PUBLIC_REPOS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Aplica a **todos** los repositorios públicos de la cuenta a la vez; no hay campo para excluir ninguno.

Restringe la interacción en todos los repositorios públicos de la cuenta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_INTERACTION_RESTRICTIONS_FOR_YOUR_PUBLIC_REPOS
label: Limitar la interacción en tus repos públicos
description: Restringe la interacción en todos los repositorios públicos de la cuenta.
submit: Aplicar límite
result: notice
fields:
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
> Afecta a la vez a todos tus repos públicos; los colaboradores actuales siguen pudiendo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.

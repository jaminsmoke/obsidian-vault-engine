---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_CREATE_ORGANIZATION_BUDGET"
nombre: "Create a budget for an organization"
familia: "Organizaciones"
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
  - "Create a budget for an organization"
---

# Create a budget for an organization

Tool `GITHUB_BILLING_CREATE_ORGANIZATION_BUDGET` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_CREATE_ORGANIZATION_BUDGET`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_BILLING_CREATE_ORGANIZATION_BUDGET
label: "Create a budget for an organization"
submit: Ejecutar
description: "Formulario de escritura para Create a budget for an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "user"
    label: "User"
  - key: "expires_at"
    label: "Fecha de fin"
  - key: "budget_type"
    label: "Tipo de presupuesto"
  - key: "budget_scope"
    label: "Alcance del presupuesto"
    type: select
    options:
      - "organization"
      - "repository"
      - "multi_user_customer"
      - "user"
  - key: "budget_amount"
    label: "Importe"
    type: number
  - key: "budget_alerting"
    label: "Alertas de presupuesto"
    type: textarea
  - key: "budget_entity_name"
    label: "Entidad"
  - key: "budget_product_sku"
    label: "Budget product sku"
  - key: "prevent_further_usage"
    label: "Prevent further usage"
    type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.

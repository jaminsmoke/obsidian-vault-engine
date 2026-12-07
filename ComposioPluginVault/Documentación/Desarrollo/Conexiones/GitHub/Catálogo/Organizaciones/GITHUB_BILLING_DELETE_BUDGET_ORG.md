---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_DELETE_BUDGET_ORG"
nombre: "Delete a budget for an organization"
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
  - "Delete a budget for an organization"
---

# Delete a budget for an organization

Tool `GITHUB_BILLING_DELETE_BUDGET_ORG` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_DELETE_BUDGET_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_BILLING_DELETE_BUDGET_ORG
label: "Delete a budget for an organization"
submit: Ejecutar
description: "Formulario de escritura para Delete a budget for an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "budget_id"
    label: "ID del presupuesto"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo.

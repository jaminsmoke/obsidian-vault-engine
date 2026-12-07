---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_GET_BUDGET_ORG"
nombre: "Ver un presupuesto de la organización"
familia: "Organizaciones"
tipo: "lectura"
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
  - "Ver un presupuesto de la organización"
---

# Ver un presupuesto de la organización

Tool `GITHUB_BILLING_GET_BUDGET_ORG` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_GET_BUDGET_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El `budget_id` es un UUID; sin presupuestos devuelve 404 «Budget with ID … not found».

Devuelve el detalle del presupuesto indicado de la organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions`, con el presupuesto `43f949b3-de26-4b3f-8e4f-4f5f541fa2a1`, devuelve `budget_product_sku: "git_lfs"`, `budget_amount: 0`, `prevent_further_usage: true` y los destinatarios de alerta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_BILLING_GET_BUDGET_ORG
label: Ver un presupuesto de la organización
description: Devuelve el detalle del presupuesto indicado de la organización.
submit: Ver presupuesto
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: budget_id
    label: "ID del presupuesto"
    required: true
    default: "43f949b3-de26-4b3f-8e4f-4f5f541fa2a1"

```

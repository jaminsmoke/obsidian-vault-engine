---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_GET_ALL_BUDGETS_ORG"
nombre: "Listar los presupuestos de la organización"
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
  - "Listar los presupuestos de la organización"
---

# Listar los presupuestos de la organización

Tool `GITHUB_BILLING_GET_ALL_BUDGETS_ORG` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_GET_ALL_BUDGETS_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Si no hay presupuestos devuelve una lista vacía; en la organización de ejemplo hay uno con alerta.

Lista los presupuestos de gasto configurados en la organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `budgets` con proyecto, `budget_amount: 0` y `alert_recipients: ["jaminsmoke"]`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_BILLING_GET_ALL_BUDGETS_ORG
label: Listar los presupuestos de la organización
description: Lista los presupuestos de gasto configurados en la organización.
submit: Listar presupuestos
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"

```

---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_GET_USAGE_REPORT_ORG"
nombre: "Informe de uso de la organización"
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
  - "Informe de uso de la organización"
---

# Informe de uso de la organización

Tool `GITHUB_BILLING_GET_USAGE_REPORT_ORG` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_GET_USAGE_REPORT_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Periodo mensual; con `year` y `month` se acota. Sin consumo, la lista viene vacía.

Devuelve el detalle de consumo facturable de la organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions`, diciembre de 2026, devuelve `usageItems` con `date: "2026-12-01T00:00:00Z"` y `grossAmount: 0.036`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_BILLING_GET_USAGE_REPORT_ORG
label: Informe de uso de la organización
description: Devuelve el detalle de consumo facturable de la organización.
submit: Ver informe
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: year
    label: "Año"
    type: number
    required: true
    default: 2026
  - key: month
    label: "Mes"
    type: number
    required: true
    default: 12

```

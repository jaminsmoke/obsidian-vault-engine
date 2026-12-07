---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_GET_PREMIUM_REQUEST_USAGE_REPORT_ORG"
nombre: "Informe de peticiones premium de la organización"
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
  - "Informe de peticiones premium de la organización"
---

# Informe de peticiones premium de la organización

Tool `GITHUB_BILLING_GET_PREMIUM_REQUEST_USAGE_REPORT_ORG` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_GET_PREMIUM_REQUEST_USAGE_REPORT_ORG`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Periodo mensual. Sin consumo, `usageItems` vuelve vacío.

Devuelve el consumo de peticiones premium (Copilot y similares) del periodo.

> [!note] Respuesta verificada
> En `SiberIA-Solutions`, diciembre de 2026, devuelve `organization`, `timePeriod` y `usageItems: []`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_BILLING_GET_PREMIUM_REQUEST_USAGE_REPORT_ORG
label: Informe de peticiones premium de la organización
description: Devuelve el consumo de peticiones premium (Copilot y similares) del periodo.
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

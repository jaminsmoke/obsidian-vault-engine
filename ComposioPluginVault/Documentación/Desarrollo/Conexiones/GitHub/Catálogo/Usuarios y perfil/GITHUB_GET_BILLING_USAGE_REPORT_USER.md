---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_BILLING_USAGE_REPORT_USER"
nombre: "Consumo de facturación"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - list
  - table
  - chart
  - button
  - actions
bloque_incompatible:
  - timeline
estado: "completado"
aliases:
  - "Consumo facturado"
---
# Consumo de facturación

Tool `GITHUB_GET_BILLING_USAGE_REPORT_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_BILLING_USAGE_REPORT_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `value`, `fields`, `list`, `table`, `chart`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 56 líneas de consumo; la primera es Copilot Premium Request (1499,12 peticiones, 59,96 bruto, 0 neto).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Detalle diario de consumo facturable del usuario, con producto, SKU, cantidad e importes.

```composio
type: table
tool: GITHUB_GET_BILLING_USAGE_REPORT_USER
label: "Consumo facturado"
path: "usageItems"
limit: 10
refresh: open
args:
  username: "jaminsmoke"
columns:
- path: "date"
  label: "Fecha"
  format: date
- path: "product"
  label: "Producto"
- path: "sku"
  label: "SKU"
- path: "quantity"
  label: "Cantidad"
  format: number
- path: "grossAmount"
  label: "Bruto"
  format: number
- path: "netAmount"
  label: "Neto"
  format: number
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: chart
tool: GITHUB_GET_BILLING_USAGE_REPORT_USER
label: "Consumo por SKU"
chartType: bar
path: "usageItems"
labelPath: "sku"
valuePath: "grossAmount"
limit: 10
refresh: manual
args:
  username: "jaminsmoke"
```

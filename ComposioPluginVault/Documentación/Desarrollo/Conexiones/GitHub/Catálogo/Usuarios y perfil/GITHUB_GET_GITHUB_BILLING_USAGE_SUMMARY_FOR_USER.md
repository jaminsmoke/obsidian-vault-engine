---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GITHUB_BILLING_USAGE_SUMMARY_FOR_USER"
nombre: "Resumen de facturación"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Resumen facturado"
---
# Resumen de facturación

Tool `GITHUB_GET_GITHUB_BILLING_USAGE_SUMMARY_FOR_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GITHUB_BILLING_USAGE_SUMMARY_FOR_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 4 SKU (Actions linux/windows/storage y Git LFS); importe bruto 1,46 + 1,28 + 3,13 + 0,04 y neto 0.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Resumen agregado por SKU del periodo, con `timePeriod`, `user` y `usageItems`.

```composio
type: table
tool: GITHUB_GET_GITHUB_BILLING_USAGE_SUMMARY_FOR_USER
label: "Resumen por SKU"
path: "usageItems"
limit: 20
refresh: open
args:
  username: "jaminsmoke"
columns:
- path: "product"
  label: "Producto"
- path: "sku"
  label: "SKU"
- path: "unitType"
  label: "Unidad"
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
type: fields
tool: GITHUB_GET_GITHUB_BILLING_USAGE_SUMMARY_FOR_USER
label: "Periodo"
refresh: manual
args:
  username: "jaminsmoke"
props:
- path: "user"
  label: "Usuario"
- path: "timePeriod.year"
  label: "Año"
  format: number
- path: "timePeriod.month"
  label: "Mes"
  format: number
```
